const express = require("express");
const router = express.Router();

// Lightweight reverse geocode stub: in production use Nominatim / Google Maps API
router.get("/reverse", async (req,res) => {
  const { lat, lng } = req.query;
  if(!lat || !lng) return res.status(400).json({message:"lat,lng required"});
  // Option: call external API here. For now return simple format.
  return res.json({ display_name: `Lat:${lat}, Lng:${lng}` });
});

module.exports = router;
