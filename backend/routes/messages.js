const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const Joi = require('joi');
const deleteOldMessages = require('../utils/reset');

// Validation schema
const messageSchema = Joi.object({
  sender: Joi.string().required(),
  text: Joi.string().required(),
  type: Joi.string().valid('text', 'image', 'video', 'nudge', 'quote').required(),
  fileUrl: Joi.string().optional()
});

// POST /api/messages
router.post('/', async (req, res) => {
  try {
    const { error } = messageSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    const message = new Message(req.body);
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/messages
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const messages = await Message.find({ room: 'ourspace' }).sort({ timestamp: -1 }).limit(limit);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/messages/old
router.delete('/old', async (req, res) => {
  try {
    const deleted = await deleteOldMessages();
    res.json({ message: `Deleted ${deleted} messages` });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;