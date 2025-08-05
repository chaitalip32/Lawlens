// backend/routes/fir.js
const express = require('express');
const router = express.Router();
const Fir = require('../models/FIR'); // ✅ fixed variable name
const { v4: uuidv4 } = require('uuid');

// Save FIR
router.post('/submit', async (req, res) => {
  try {
    const firId = uuidv4().split('-')[0].toUpperCase(); // short FIR ID
    const newFir = new Fir({
      ...req.body,
      firId,
      statusHistory: [{ status: 'Submitted', timestamp: new Date() }]
    });

    await newFir.save();
    res.json({ success: true, msg: 'FIR submitted', firId });
  } catch (err) {
    console.error('FIR Save Error:', err);
    res.status(500).json({ success: false, msg: 'Failed to submit FIR' });
  }
});

// Get FIR status by ID
router.get('/status/:firId', async (req, res) => {
  try {
    const fir = await Fir.findOne({ firId: req.params.firId });
    if (!fir) return res.status(404).json({ msg: 'FIR not found' });

    res.json({
      firId: fir.firId,
      status: fir.status,
      history: fir.statusHistory
    });
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching FIR status' });
  }
});

// Get all FIRs by phone or email
router.get('/by-user', async (req, res) => {
  try {
    const { email, phone } = req.query;
    const query = email ? { email } : { phone };
    const firs = await Fir.find(query).sort({ createdAt: -1 });

    res.json(firs);
  } catch (err) {
    res.status(500).json({ msg: 'Failed to retrieve FIRs' });
  }
});

module.exports = router;
