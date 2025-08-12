const express = require("express");
const router = express.Router();
const FIR = require("../models/FIR");
const Station = require("../models/Station");
const nodemailer = require("nodemailer");

let otpStore = {}; // Temporary in-memory OTP store

// Email transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Get stations for dropdown
router.get("/stations", async (req, res) => {
  try {
    const stations = await Station.find({}, "name");
    res.json(stations);
  } catch (err) {
    res.status(500).json({ message: "Error fetching stations" });
  }
});

// Send OTP
router.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[email] = otp;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "LawLens FIR OTP Verification",
      text: `Your OTP for FIR submission is: ${otp}`
    });
    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error sending OTP" });
  }
});

// Verify OTP
router.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (otpStore[email] && otpStore[email] == otp) {
    delete otpStore[email];
    return res.json({ verified: true });
  }
  res.status(400).json({ verified: false, message: "Invalid OTP" });
});

// Submit FIR
router.post("/submit", async (req, res) => {
  try {
    const fir = new FIR(req.body);
    await fir.save();

    // Send confirmation email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: req.body.complainantEmail,
      subject: "FIR Submitted Successfully",
      text: `Your FIR has been submitted successfully. FIR ID: ${fir.firNumber}`
    });

    res.json({ message: "FIR submitted successfully", firNumber: fir.firNumber });
  } catch (err) {
    res.status(500).json({ message: "Error submitting FIR", error: err.message });
  }
});

module.exports = router;
