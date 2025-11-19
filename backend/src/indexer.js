// backend/src/indexer.js
// Basic indexer — connects to Ganache & prints block number

require("dotenv").config();
const { ethers } = require("ethers");

// RPC from .env or fallback
const RPC_URL = process.env.RPC_URL || "http://127.0.0.1:7545";

async function main() {
  console.log("Connecting to RPC:", RPC_URL);

  const provider = new ethers.JsonRpcProvider(RPC_URL);

  const blockNumber = await provider.getBlockNumber();
  console.log("Connected! Current block:", blockNumber);

  console.log("Indexer running... (event listeners will be added later)");
}

main();
