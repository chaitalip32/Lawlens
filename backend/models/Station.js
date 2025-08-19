  const mongoose = require("mongoose");

  const StationSchema = new mongoose.Schema({
    stationCode: { type: String, required: true, unique: true }, // ✅ Unique station identifier
    name: { type: String, required: true },
    area: { type: String }, // Optional area/district
    location: { type: String, required: true },
    contactNumber: { type: Number }, // ✅ Changed to Number
    email: { type: String },
    officersCount: { type: Number },
    createdAt: { type: Date, default: Date.now }
  });

  module.exports = mongoose.model("Station", StationSchema);
