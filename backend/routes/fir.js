const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const FIR = require("../models/FIR");
const Station = require("../models/Station");
const nodemailer = require("nodemailer");

let otpStore = {}; // Temporary in-memory OTP store

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Folder to store files
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// Allowed file types
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "video/mp4", "application/pdf"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, PNG, MP4, and PDF files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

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

// Submit FIR with file upload
router.post("/submit", upload.array("mediaFiles", 5), async (req, res) => {
  try {
    // Extract uploaded file info
    const mediaFiles = req.files.map(file => ({
      filename: file.filename,
      url: `/uploads/${file.filename}`
    }));

    // Merge form data with uploaded files
    const firData = {
      ...req.body,
      mediaFiles
    };

    const fir = new FIR(firData);
    await fir.save();

    // Send confirmation email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: req.body.complainantEmail,
      subject: "FIR Submitted Successfully",
      text: `Your FIR has been submitted successfully. FIR ID: ${fir.firNumber}`
    });
    console.log("Saved FIR:", fir);

    res.json({ message: "FIR submitted successfully", firNumber: fir.firNumber });
  } catch (err) {
    res.status(500).json({ message: "Error submitting FIR", error: err.message });
  }
});

// Search FIR by FIR ID
router.get("/status/:firId", async (req, res) => {
  try {
    const fir = await FIR.findOne({ firNumber: req.params.firId });
    if (!fir) return res.status(404).json({ message: "FIR not found" });
    res.json(fir);
  } catch (err) {
    res.status(500).json({ message: "Error fetching FIR", error: err.message });
  }
});

// Search FIRs by email or phone
router.get("/by-user", async (req, res) => {
  try {
    const { email, phone } = req.query;

    let query = {};
    if (email) {
      query.complainantEmail = email;
    } else if (phone) {
      query.complainantContact  = phone;
    } else {
      return res.status(400).json({ message: "Please provide email or phone" });
    }

    const firs = await FIR.find(query);
    if (!firs.length) return res.status(404).json({ message: "No FIRs found" });

    res.json(firs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching FIRs", error: err.message });
  }
});

// Get all FIRs (for Admin)
router.get("/all", async (req, res) => {
  try {
    const firs = await FIR.find().sort({ createdAt: -1 });
    res.json(firs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching FIRs", error: err.message });
  }
});

// Delete FIR by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedFIR = await FIR.findByIdAndDelete(req.params.id);
    if (!deletedFIR) return res.status(404).json({ message: "FIR not found" });
    res.json({ message: "FIR deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting FIR", error: err.message });
  }
});

// PUT /api/fir/:id/status
// For police to update status and send email to user about FIR status updation

router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedFIR = await FIR.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedFIR) {
      return res.status(404).json({ message: "FIR not found" });
    }

    // Send status update email to complainant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: updatedFIR.complainantEmail,
      subject: `FIR Status Update - FIR ID: ${updatedFIR.firNumber}`,
      text: `Dear ${updatedFIR.complainantName},

Your FIR (ID: ${updatedFIR.firNumber}) status has been updated.

Current Status: ${updatedFIR.status}

Thank you,
LawLens`
    });

    res.json({
      message: "FIR status updated and email notification sent",
      fir: updatedFIR
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// Get FIRs by stationCode
router.get("/station/:stationCode", async (req, res) => {
  try {
    const { stationCode } = req.params;

    console.log("StationCode:", stationCode);
    const firs = await FIR.find({ assignedStation: stationCode }).sort({ createdAt: -1 });
    console.log("FIRs found:", firs);
    
    console.log(firs);
    res.json(firs);

    
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching FIRs" });
  }
});


module.exports = router;
