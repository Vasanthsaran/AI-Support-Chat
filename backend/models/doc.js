const mongoose = require('mongoose');

const DocSchema = new mongoose.Schema({
  title: { type: String },
  content: { type: String, required: true },
  embedding: { type: [Number], index: '2dsphere' },
  metadata: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Doc', DocSchema);
