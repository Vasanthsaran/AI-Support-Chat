const express = require('express');
const router = express.Router();
const Chat = require('../models/chat');
const Doc = require('../models/doc');
const { createEmbedding, chatCompletion } = require('../openaiClient');

function cosineSim(a, b) {
  let dot = 0, la = 0, lb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    la += a[i] * a[i];
    lb += b[i] * b[i];
  }
  return dot / (Math.sqrt(la) * Math.sqrt(lb) + 1e-12);
}

// POST /api/chat
// body: { conversationId, message }
router.post('/', async (req, res) => {
  try {
    const { conversationId, message } = req.body;
    if (!conversationId || !message) return res.status(400).json({ error: 'Missing fields' });

    // Save user message
    await Chat.create({ conversationId, role: 'user', content: message });

    // Build context: recent messages
    const recent = await Chat.find({ conversationId }).sort({ createdAt: -1 }).limit(8).lean();
    const historyMessages = recent.reverse().map(m => ({ role: m.role, content: m.content }));

    // Create embedding for query and retrieve top docs (simple in-memory similarity)
    const qEmbed = await createEmbedding(message);
    const docs = await Doc.find({}).lean();
    const scored = docs.map(d => ({ doc: d, score: cosineSim(qEmbed, d.embedding || []) }));
    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 3).filter(s => s.score > 0.6).map(s => s.doc.content);

    // Create messages for LLM
    const systemPrompt = `You are a helpful support assistant. Use the provided company documents to answer user questions accurately. If you don't know, say you don't know.`;

    const messages = [
      { role: 'system', content: systemPrompt },
    ];

    if (top.length) {
      messages.push({ role: 'system', content: `Company documents (for reference):\n${top.join('\n---\n')}` });
    }

    messages.push(...historyMessages);
    messages.push({ role: 'user', content: message });

    const reply = await chatCompletion({ messages });

    // Save assistant reply
    await Chat.create({ conversationId, role: 'assistant', content: reply });

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to handle chat' });
  }
});

// GET /api/chat/history?conversationId=...
router.get('/history', async (req, res) => {
  const { conversationId } = req.query;
  if (!conversationId) return res.status(400).json({ error: 'Missing conversationId' });
  const messages = await Chat.find({ conversationId }).sort({ createdAt: 1 }).lean();
  res.json({ messages });
});

module.exports = router;
