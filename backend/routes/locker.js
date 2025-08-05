const express = require('express');
const router = express.Router();
const multer = require('multer');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');
const Locker = require('../models/Locker'); // Mongoose model

// Ensure uploads folder exists
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const encryptedName = crypto.randomBytes(8).toString('hex') + path.extname(file.originalname);
    cb(null, encryptedName);
  },
});

// Optional: validate file types
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['.png', '.jpg', '.jpeg', '.pdf', '.mp3', '.mp4', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) {
      return cb(new Error('File type not allowed'), false);
    }
    cb(null, true);
  }
});

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const { description, userId } = req.body;

    const newEntry = new Locker({
      userId,
      fileName: req.file.filename,
      originalName: req.file.originalname,
      description,
    });

    await newEntry.save();
    res.json({ success: true, msg: 'File uploaded securely', entry: newEntry });
  } catch (err) {
    console.error('Upload Error:', err);
    res.status(500).json({ success: false, msg: 'File upload failed' });
  }
});

// Get all documents by user ID
router.get('/by-user/:userId', async (req, res) => {
  try {
    const docs = await Locker.find({ userId: req.params.userId }).sort({ uploadedAt: -1 });
    res.json(docs);
  } catch (err) {
    console.error('Fetch Error:', err);
    res.status(500).json({ msg: 'Failed to fetch documents' });
  }
});


module.exports = router;
