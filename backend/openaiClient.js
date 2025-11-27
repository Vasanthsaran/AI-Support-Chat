let client = null;

function getClient() {
  if (client) return client;
  const key = process.env.OPENAI_API_KEY;
  if (!key || key === 'your_openai_api_key_here') return null;
  // Require the SDK lazily so missing env vars don't cause module-load crashes
  const OpenAI = require('openai');
  client = new OpenAI({ apiKey: key });
  return client;
}

async function createEmbedding(text) {
  const c = getClient();
  if (!c) {
    // If no API key, return an empty embedding so server can continue to operate.
    return [];
  }
  try {
    const model = 'text-embedding-3-small';
    const resp = await c.embeddings.create({ model, input: text });
    return resp.data[0].embedding;
  } catch (err) {
    console.error('Embedding error:', err.message);
    return [];
  }
}

async function chatCompletion({ messages, maxTokens = 800 }) {
  const c = getClient();
  if (!c) {
    // Provide a clear placeholder reply when no LLM key is configured.
    return "LLM not configured. Set OPENAI_API_KEY in backend/.env to enable real responses.";
  }

  try {
    const model = 'gpt-4o-mini';
    const resp = await c.chat.completions.create({
      model,
      messages,
      max_tokens: maxTokens,
    });

    if (resp.choices && resp.choices.length) {
      return resp.choices[0].message?.content || resp.choices[0].message;
    }
    return '';
  } catch (err) {
    console.error('Chat completion error:', err.message);
    return 'Sorry, there was an error processing your request. Please check your API key.';
  }
}

module.exports = { createEmbedding, chatCompletion };
