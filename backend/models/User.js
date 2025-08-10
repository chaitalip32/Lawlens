// backend/models/UserActivation.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  phone:    { type: String, required: true },
  address:  { type: String },
  dob:      { type: Date },
  password: { type: String, required: true },
  role:     { type: String, enum: ['Citizen', 'Police', 'Admin'], default: 'Citizen' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
