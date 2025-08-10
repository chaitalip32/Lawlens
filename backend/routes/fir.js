const express = require("express");
const router = express.Router();
const FIR = require("../models/FIR");
const { sendEmail } = require("../utils/email");

// Submit FIR
router.post("/", async (req, res) => {
  try {
    const firData = req.body;

    if (!firData.complainantEmail) {
      return res.status(400).json({ message: "Complainant email is required" });
    }

    // Additional validations can be added here

    // Save FIR
    const fir = new FIR(firData);
    await fir.save();

    // Send confirmation email
    await sendEmail(
      fir.complainantEmail,
      "FIR Submission Confirmation",
      `Your FIR has been successfully submitted.\nReference ID: ${fir.firNumber}\nThank you for your cooperation.`
    );

    res.json({ message: "FIR submitted successfully.", fir });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to submit FIR." });
  }
});

// Get FIR PDF placeholder
router.get("/:id/pdf", async (req, res) => {
  const { id } = req.params;
  // TODO: Implement PDF generation logic here
  res.status(501).send("PDF generation not implemented yet.");
});

module.exports = router;
