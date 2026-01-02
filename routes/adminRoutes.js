const express = require("express");
const Admin = require("../models/Admin");
const Contact = require("../models/Contact");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/login", (req, res) => {
  res.sendFile("admin-login.html", { root: "views" });
});

router.post("/login", async (req, res) => {
  const { username, password  } = req.body;

  const admin = await Admin.findOne({ username, password });
  if (!admin) return res.send("Invalid credentials");

  req.session.adminId = admin._id;
  res.redirect("/admin");
});

router.get("/", auth, (req, res) => {
  res.sendFile("admin.html", { root: "views" });
});

router.get("/messages", auth, async (req, res) => {
  const messages = await Contact.find().sort({ date: -1 });
  res.json(messages);
});

router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/admin/login");
});

module.exports = router;
