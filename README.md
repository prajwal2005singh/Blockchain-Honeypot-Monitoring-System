# 🛡️ Blockchain Honeypot Monitoring System  
A complete end-to-end Web3 security monitoring system that:

- Deploys intentionally vulnerable smart contracts (honeypots)
- Lets attackers interact with them (simulated using Ganache)
- Listens to contract events using an off-chain indexer
- Detects malicious activity (e.g., reentrancy)
- Stores data in JSON
- Serves API endpoints via Express.js
- Visualizes activity on a React dashboard

This project is perfect for learning:
- Smart contract vulnerabilities  
- Event indexing  
- Attack detection  
- Web3 + backend + frontend full-stack workflow  

---

# ⚙️ Project Architecture

honeypot/
├── backend/
│ ├── src/
│ │ ├── server.js # Express API
│ │ └── indexer.js # Event indexer + detection
│ ├── data/
│ │ ├── transactions.json # All events
│ │ └── attacks.json # Detected attacks
│ └── .env
│
├── frontend/
│ ├── src/
│ │ ├── pages/ # Home / Transactions / Attacks
│ │ └── components/
│ └── index.html
│
└── utils/ # Future helpers

# 🧱 Tech Stack

**Smart Contracts:** Solidity, Remix  
**Local Blockchain:** Ganache  
**Backend:** Node.js, Express.js, Ethers.js  
**Frontend:** React, Vite, TypeScript  
**Data Storage:** JSON (upgradable to MongoDB/PostgreSQL)

