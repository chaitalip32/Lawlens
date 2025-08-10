const mongoose = require("mongoose");

const FIRSchema = new mongoose.Schema({
  firNumber: { type: String, unique: true, required: true },
  complainantType: { type: String, required: true },
  complainantName: { type: String, required: true },
  complainantContact: { type: String, required: true },
  complainantEmail: { type: String, required: true },
  crimeType: { type: String, required: true },
  crimeDescription: { type: String, required: true },
  crimeLocationAddress: { type: String, required: true },
  crimeLocationCoordinates: {
    lat: Number,
    lng: Number,
  },
  victimName: String,
  victimGender: String,
  victimDOB: Date,
  victimContact: String,
  suspectDetails: String,
  mediaFiles: [{ filename: String, url: String }],
  assignedStation: { type: String, ref: "Station", required: true },
  status: { type: String, default: "Pending" },
  notes: [{ text: String, date: Date }],
  createdAt: { type: Date, default: Date.now },
});

// Auto-generate FIR number if missing before save
FIRSchema.pre("save", function (next) {
  if (!this.firNumber) {
    this.firNumber = "FIR-" + Date.now();
  }
  next();
});

module.exports = mongoose.model("FIR", FIRSchema);
