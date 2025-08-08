// routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { fullName, email, phone, address, dob, password, confirmPassword } = req.body;

    // Basic validation
    if (!fullName || !email || !phone || !password || !confirmPassword) {
      return res.status(400).json({ msg: "Please fill all required fields" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ msg: "Passwords do not match" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user - force default role for new registrations
    const newUser = new User({
      fullName,
      email,
      phone,
      address,
      dob,
      password: hashedPassword,
      role: req.body.role || 'Citizen'
    });

    await newUser.save();

    res.status(201).json({ msg: "Registration successful!" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: 'Please enter all fields' });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    // Create JWT (or you can use express-session)
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    // Send token in cookie
    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax', // for local dev
    });

    res.json({
      msg: 'Login successful',
      user: {
        fullName: user.fullName,
        role: user.role,
        email: user.email,
      },
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
