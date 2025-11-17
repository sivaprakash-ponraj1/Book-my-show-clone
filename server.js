const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

mongoose.connect("mongodb://localhost:27017/bookmyshow")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

app.get("/", (req, res) => {
  res.send("🚀 Server is running successfully!");
});

app.listen(3000, () => {
  console.log("✅ Server started on http://localhost:3000");
});
