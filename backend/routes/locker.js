const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const multer = require('multer');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');
const Locker = require('../models/Locker'); // Mongoose model

// Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const encryptedName = crypto.randomBytes(8).toString('hex') + path.extname(file.originalname);
    cb(null, encryptedName);
  },
});

// Multer setup
const allowedExtensions = ['.png', '.jpg', '.jpeg', '.pdf', '.mp3', '.mp4', '.docx'];
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.includes(ext)) {
      return cb(new Error(`Invalid file type! Allowed types: ${allowedExtensions.join(', ')}`));
    }
    cb(null, true);
  }
});

// Upload route using email
router.post('/upload', (req, res) => {
  upload.single('file')(req, res, async function(err) {
    if (err) {
      // Multer file type error or other upload error
      return res.status(400).json({ success: false, msg: err.message });
    }

    try {
      const { description, email } = req.body;
      if (!email) return res.status(400).json({ success: false, msg: 'Email is required' });
      if (!req.file) return res.status(400).json({ success: false, msg: 'No file selected' });

      const newEntry = new Locker({
        email,
        fileName: req.file.filename,
        originalName: req.file.originalname,
        description,
      });

      await newEntry.save();
      res.json({ success: true, msg: 'File uploaded successfully', entry: newEntry });
    } catch (err) {
      console.error('Upload Error:', err);
      res.status(500).json({ success: false, msg: 'Server error. File upload failed.' });
    }
  });
});

// Get documents by email
router.get('/by-user-email', async (req, res) => {
  try {
    const email = req.query.email;
    if (!email) return res.status(400).json({ msg: "Email is required" });

    const docs = await Locker.find({ email }).sort({ uploadedAt: -1 });
    res.json(docs);
  } catch (err) {
    console.error('Fetch Error:', err);
    res.status(500).json({ msg: 'Failed to fetch documents' });
  }
});

// DELETE /api/locker/:id
router.delete('/:id', async (req, res) => {
	try {
		const file = await Locker.findByIdAndDelete(req.params.id);
		if (!file) return res.status(404).json({ success: false, msg: "File not found" });

		// Delete the actual file from uploads folder
		const filePath = path.join(__dirname, '../uploads', file.fileName);
		if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

		res.json({ success: true, msg: "File deleted successfully" });
	} catch (err) {
		console.error(err);
		res.status(500).json({ success: false, msg: "Server error. Could not delete file." });
	}
});

module.exports = router;
