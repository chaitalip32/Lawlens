require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/auth');
const lockerRoutes = require('./routes/locker');
const legalSuggest = require('./routes/legalSuggest');
const stationRoutes = require("./routes/stationRoutes");
const firRoutes = require("./routes/fir");
const app = express();
const analyticsRoutes = require("./routes/analytics");
// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // exact frontend URL
  credentials: true               // allow cookies/credentials
}));

app.use(express.json());
// app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // serve uploaded files

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/locker', lockerRoutes);
app.use('/api', legalSuggest);
app.use("/api/stations", stationRoutes);
app.use("/api/fir", firRoutes);
app.use("/api/analytics", analyticsRoutes);

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
  console.log(process.env.PORT, process.env.MONGO_URI);

});
