const express = require("express");
const router = express.Router();
const OTP = require("../models/OTP");
const { sendEmail } = require("../utils/email");

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send OTP
router.post("/send", async (req, res) => {
  const { email /*, assignedStation */ } = req.body;
  if (!email) return res.status(400).json({ message: "Email is required" });

  try {
    const otpCode = generateOTP();

    // Remove existing OTPs for this email
    await OTP.deleteMany({ email });

    // Save new OTP
    const otp = new OTP({ email, otp: otpCode });
    await otp.save();

    // Send OTP email
    await sendEmail(
      email,
      "Your OTP for FIR Submission",
      `Your One-Time Password (OTP) for FIR submission is: ${otpCode}. It expires in 5 minutes.`
    );

    res.json({ message: "OTP sent successfully to your email." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to send OTP. Please try again later." });
  }
});

// Verify OTP
router.post("/verify", async (req, res) => {
  console.log("Verify OTP req.body:", req.body); // Add this log
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }

  try {
    const record = await OTP.findOne({ email, otp });
    if (!record) return res.status(400).json({ message: "Invalid or expired OTP." });

    // OTP verified — remove to prevent reuse
    await OTP.deleteMany({ email });

    res.json({ message: "OTP verified successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "OTP verification failed." });
  }
});

module.exports = router;
