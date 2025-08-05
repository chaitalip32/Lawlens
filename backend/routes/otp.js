const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

let generatedOTP = '';
let otpEmail = '';

router.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ msg: 'Email is required' });

  generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
  otpEmail = email;

  // Use your Gmail or any SMTP service
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,  // Add to your .env
      pass: process.env.EMAIL_PASS   // Add to your .env
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'LawLens OTP Verification',
    text: `Your OTP for FIR confirmation is ${generatedOTP}`
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ msg: 'OTP sent successfully' });
  } catch (err) {
    console.error('OTP Send Error:', err);
    res.status(500).json({ msg: 'Failed to send OTP' });
  }
});

router.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  if (email === otpEmail && otp === generatedOTP) {
    return res.json({ success: true, msg: 'OTP verified successfully' });
  }
  return res.status(400).json({ success: false, msg: 'Invalid OTP' });
});

module.exports = router;
