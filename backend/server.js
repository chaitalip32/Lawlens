require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const otpRoutes = require('./routes/otp');
const firRoutes = require('./routes/fir');
const stationsRoutes = require("./routes/stations");
const geocodeRoutes = require("./routes/geocode");
const lockerRoutes = require('./routes/locker');
const legalSuggest = require('./routes/legalSuggest');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // exact frontend URL
  credentials: true               // allow cookies/credentials
}));

app.use(express.json());
// app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/otp', otpRoutes);
app.use('/api/fir', firRoutes);
app.use('/api/locker', lockerRoutes);
app.use("/api/stations", stationsRoutes);
app.use("/api/geocode", geocodeRoutes);
app.use('/api', legalSuggest);

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
  console.log(process.env.PORT, process.env.MONGO_URI);

});
