// backend/server.js
require('dotenv').config(); // ✅ Top of the file

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const otpRoutes = require('./routes/otp');
const firRoutes = require('./routes/fir');
const lockerRoutes = require('./routes/locker');
const path = require('path');
const legalSuggestRoute = require('./routes/legalSuggest');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/otp', otpRoutes);
app.use('/api/fir', firRoutes);
app.use('/api/fir', require('./routes/fir'));
app.use('/api/locker',lockerRoutes);
app.use('/api/locker', lockerRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/legal-suggest', legalSuggestRoute);

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.use('/api', authRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
