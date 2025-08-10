// routes/stationRoutes.js
const express = require("express");
const router = express.Router();
const Station = require("../models/Station");

// ✅ Add Police Station
router.post("/add", async (req, res) => {
  try {
    const {
      stationCode,
      name,
      area,
      location,
      contactNumber,
      email,
      officersCount,
    } = req.body;

    // Required fields
    if (!stationCode?.trim() || !name?.trim() || !location?.trim()) {
      return res
        .status(400)
        .json({ error: "Station code, name, and location are required." });
    }

    // Contact number validation
    if (contactNumber && !/^\d{10}$/.test(contactNumber)) {
      return res.status(400).json({ error: "Contact number must be 10 digits." });
    }

    // Email validation
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: "Invalid email format." });
    }

    // Officers count validation
    if (
      officersCount !== undefined &&
      (!Number.isInteger(officersCount) || officersCount < 0)
    ) {
      return res
        .status(400)
        .json({ error: "Officers count must be a positive integer." });
    }

    // Prevent duplicate station codes
    const existingCode = await Station.findOne({
      stationCode: stationCode.trim(),
    });
    if (existingCode) {
      return res.status(409).json({ error: "Station code already exists." });
    }

    // Prevent duplicate stations (name + area)
    const existingStation = await Station.findOne({
      name: name.trim(),
      area: area?.trim(),
    });
    if (existingStation) {
      return res
        .status(409)
        .json({ error: "A station with this name already exists in this area." });
    }

    const newStation = new Station({
      stationCode: stationCode.trim(),
      name: name.trim(),
      area: area?.trim(),
      location: location.trim(),
      contactNumber: contactNumber ? Number(contactNumber) : undefined,
      email: email?.trim(),
      officersCount,
    });

    await newStation.save();
    res.status(201).json({
      message: "Station added successfully",
      station: newStation,
    });
  } catch (err) {
    console.error("Add Station Error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ Get all stations
router.get("/", async (req, res) => {
  try {
    const stations = await Station.find();
    res.json(stations);
  } catch (err) {
    console.error("Get All Stations Error:", err);
    res.status(500).json({ error: "Failed to fetch stations" });
  }
});

// ✅ Get all stations
router.get("/", async (req, res) => {
  try {
    const stations = await Station.find();
    res.json(stations);
  } catch (err) {
    console.error("Get All Stations Error:", err);
    res.status(500).json({ error: "Failed to fetch stations" });
  }
});

// ✅ Get single station by ID
router.get("/:id", async (req, res) => {
  try {
    const station = await Station.findById(req.params.id);
    if (!station) {
      return res.status(404).json({ error: "Station not found" });
    }
    res.json(station);
  } catch (err) {
    console.error("Get Station by ID Error:", err);
    res.status(500).json({ error: "Failed to fetch station" });
  }
});



// ✅ Update station by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedStation = await Station.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedStation) {
      return res.status(404).json({ error: "Station not found" });
    }

    res.json({
      message: "Station updated successfully",
      station: updatedStation,
    });
  } catch (err) {
    console.error("Update Station Error:", err);
    res.status(500).json({ error: "Failed to update station" });
  }
});

// ✅ Delete station by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedStation = await Station.findByIdAndDelete(req.params.id);

    if (!deletedStation) {
      return res.status(404).json({ error: "Station not found" });
    }

    res.json({ message: "Station deleted successfully" });
  } catch (err) {
    console.error("Delete Station Error:", err);
    res.status(500).json({ error: "Failed to delete station" });
  }
});

module.exports = router;
