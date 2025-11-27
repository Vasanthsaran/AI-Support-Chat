const express = require('express');
const multer = require('multer');
const router = express.Router();
const Doc = require('../models/doc');
const { createEmbedding } = require('../openaiClient');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

// Simple upload endpoint: text body or file
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    let content = req.body.content || '';
    let title = req.body.title || 'uploaded';

    if (req.file) {
      content = req.file.buffer.toString('utf8');
      title = req.body.title || req.file.originalname;
    }

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'No content provided' });
    }

    console.log('Uploading document:', { title, contentLength: content.length });

    // Create embedding (will be empty array if API key not set)
    const embedding = await createEmbedding(content);
    console.log('Embedding created, length:', embedding.length);

    const doc = new Doc({ title, content, embedding: embedding || [], metadata: { source: 'admin_upload', uploadedAt: new Date() } });
    const saved = await doc.save();
    console.log('Document saved:', saved._id);

    res.json({ ok: true, message: 'Document uploaded successfully', docId: saved._id });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Failed to upload: ' + (err.message || err) });
  }
});

module.exports = router;
