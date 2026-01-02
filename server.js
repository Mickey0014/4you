require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const app = express();

// Middleware
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
  })
);

// MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

// Routes
app.use("/", require("./routes/contactRoutes"));
app.use("/admin", require("./routes/adminRoutes"));

// Pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/service-social", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "service-social.html"));
});

app.get("/service-content", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "service-content.html"));
});

app.get("/service-ads", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "service-ads.html"));
});

app.get("/service-brand", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "service-brand.html"));
});

app.get("/success", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "success.html"));
});

// Server

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});