// models/Locker.js
const mongoose = require('mongoose');

const lockerSchema = new mongoose.Schema({
  email: { type: String, required: true },       // store email instead of userId
  fileName: { type: String, required: true },    // saved file name on server
  originalName: { type: String, required: true },// original uploaded file name
  description: { type: String },
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Locker', lockerSchema);
