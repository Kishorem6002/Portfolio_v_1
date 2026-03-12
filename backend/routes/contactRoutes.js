const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const sendMail = require("../utils/sendMail");

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required",
      });
    }

    const newContact = new Contact({
      name,
      email,
      subject,
      message,
    });

    await newContact.save();

    try {
      await sendMail({ name, email, message });
    } catch (mailError) {
      console.error("Mail sending failed:", mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Message saved successfully",
    });
  } catch (error) {
    console.error("Error saving contact message:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;