require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const cron = require('node-cron');
const messagesRouter = require('./routes/messages');
const uploadRouter = require('./routes/upload');
const deleteOldMessages = require('./utils/reset');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(rateLimit({ windowMs: 60 * 1000, max: 100 })); // 100 requests per minute

// Routes
app.use('/api/messages', messagesRouter);
app.use('/api/upload', uploadRouter);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Server error' });
});

// Cron job
cron.schedule('0 * * * *', deleteOldMessages); // Every hour

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});