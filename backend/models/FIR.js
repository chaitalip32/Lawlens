// backend/models/FIR.js
const mongoose = require('mongoose');

const statusHistorySchema = new mongoose.Schema({
  status: String,
  timestamp: { type: Date, default: Date.now },
});

const firSchema = new mongoose.Schema({
  firId: String,
  fullName: String,
  email: String,
  phone: String,
  incident: String,
  location: String,
  datetime: String,
  suspect: String,
  status: {
    type: String,
    default: 'Submitted'
  },
  statusHistory: [statusHistorySchema]
}, { timestamps: true });

module.exports = mongoose.model('FIR', firSchema);
