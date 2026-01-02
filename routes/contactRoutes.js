const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

router.post("/contact", async (req, res) => {
  try {
    await Contact.create(req.body);
    res.redirect("/success");
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
