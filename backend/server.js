const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "NAMAA REWARDS Backend is running 🚀"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    project: "NAMAA REWARDS",
    mode: "TEST"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`NAMAA Backend running on port ${PORT}`);
});
