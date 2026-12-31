const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { createClient } = require("@supabase/supabase-js");

const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY
);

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

app.get("/api/database-status", async (req, res) => {
  try {
    const { error } = await supabase
      .from("app_settings")
      .select("*")
      .limit(1);

    if (error) {
      return res.status(500).json({
        success: false,
        message: "Database connection failed"
      });
    }

    res.json({
      success: true,
      message: "Supabase connected successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`NAMAA Backend running on port ${PORT}`);
});
