const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  text: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  type: { type: String, enum: ['text', 'image', 'video', 'nudge', 'quote'], required: true },
  fileUrl: { type: String },
  room: { type: String, default: 'ourspace' }
});

messageSchema.index({ timestamp: -1 });
messageSchema.index({ room: 1 });

module.exports = mongoose.model('Message', messageSchema);