const Message = require('../models/Message');

async function deleteOldMessages() {
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const result = await Message.deleteMany({ timestamp: { $lt: cutoff } });
  console.log(`Reset complete: ${result.deletedCount} messages deleted`);
  return result.deletedCount;
}

module.exports = deleteOldMessages;