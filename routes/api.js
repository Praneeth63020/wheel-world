const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const TestDrive = require("../models/TestDrive");

// ─── Submit Contact / Interest Form ─────────────────────
router.post("/contact", async (req, res) => {
  try {
    const { name, email, city, state, phone, interest, message } = req.body;
    const contact = new Contact({ name, email, city, state, phone, interest, message });
    await contact.save();
    
    if (req.headers["content-type"]?.includes("application/json")) {
      return res.json({ success: true, message: "Thank you! We'll reach out soon." });
    }
    res.redirect("/?submitted=true");
  } catch (err) {
    if (req.headers["content-type"]?.includes("application/json")) {
      return res.status(400).json({ success: false, message: err.message });
    }
    res.redirect("/?error=true");
  }
});

// ─── Book Test Drive ─────────────────────────────────────
router.post("/test-drive", async (req, res) => {
  try {
    const { name, email, phone, carModel, preferredDate, location } = req.body;
    const booking = new TestDrive({ name, email, phone, carModel, preferredDate, location });
    await booking.save();
    res.redirect("/test-drive?success=true");
  } catch (err) {
    res.redirect("/test-drive?error=true");
  }
});

module.exports = router;
