import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Home route
app.get("/", (req, res) => {
  res.send("😊 Smile Emoji Game Backend is running!");
});

// ✅ Save player score
app.post("/save-score", (req, res) => {
  const { playerName, score } = req.body;
  if (!playerName || score === undefined) {
    return res.status(400).send("Missing player name or score");
  }

  const sql = "INSERT INTO scores (player_name, score) VALUES (?, ?)";
  db.query(sql, [playerName, score], (err, result) => {
    if (err) {
      console.error("❌ Error saving score:", err);
      return res.status(500).send("Error saving score");
    }
    res.send("✅ Score saved successfully!");
  });
});

// ✅ Fetch top 5 scores
app.get("/scores", (req, res) => {
  db.query("SELECT * FROM scores ORDER BY score DESC LIMIT 20", (err, results) => {
    if (err) {
      console.error("❌ Error fetching scores:", err);
      return res.status(500).send("Error fetching scores");
    }
    res.json(results);
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
