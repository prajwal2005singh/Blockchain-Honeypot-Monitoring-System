// backend/src/server.js
// Basic Express API (will be extended later)

const express = require("express");
const cors = require("cors");
const fs = require("fs");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// Read JSON helper
function readJSON(path) {
  try {
    return JSON.parse(fs.readFileSync(path));
  } catch (e) {
    return [];
  }
}

// Routes
app.get("/api/txs", (req, res) => {
  const txs = readJSON(__dirname + "/../data/transactions.json");
  res.json(txs);
});

app.get("/api/attacks", (req, res) => {
  const attacks = readJSON(__dirname + "/../data/attacks.json");
  res.json(attacks);
});

app.get("/api/summary", (req, res) => {
  const txs = readJSON(__dirname + "/../data/transactions.json");
  const attacks = readJSON(__dirname + "/../data/attacks.json");

  res.json({
    totalTxs: txs.length,
    totalAttacks: attacks.length,
    attackPercentage: txs.length ? ((attacks.length / txs.length) * 100).toFixed(2) : 0,
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("API running on port " + PORT));
