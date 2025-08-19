
const express = require("express");
const router = express.Router();
const FIR = require("../models/FIR");
// GET /api/analytics/monthly
router.get("/monthly", async (req, res) => {
  try {
    const firs = await FIR.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    // Convert to readable month names
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const result = firs.map(f => ({
      month: months[f._id - 1],
      count: f.count,
    }));

    res.json(result);
  } catch (err) {
    console.error("Error fetching monthly analytics:", err);
    res.status(500).json({ error: "Failed to fetch monthly analytics" });
  }
});

// GET /api/analytics/crime-types
router.get("/crime-types", async (req, res) => {
  try {
    const types = await FIR.aggregate([
      {
        $group: {
          _id: "$crimeType", // assuming crimeType field exists
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    const result = types.map(t => ({
      type: t._id || "Unknown",
      count: t.count,
    }));

    res.json(result);
  } catch (err) {
    console.error("Error fetching crime types:", err);
    res.status(500).json({ error: "Failed to fetch crime types" });
  }
});


module.exports = router;