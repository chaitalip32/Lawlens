const express = require("express");
const router = express.Router();

// Example static list; in production store in DB
const stations = [
  { _id: "st-001", name: "Central Police Station", area: "Central City", location: "10 Main St, Central City" },
  { _id: "st-002", name: "Northside Police Station", area: "North District", location: "45 North Ave" },
];

router.get("/", (req,res) => res.json(stations));

module.exports = router;
