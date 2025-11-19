import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Transactions from "./pages/Transactions";
import Attacks from "./pages/Attacks";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <h1>Honeypot Monitoring Dashboard</h1>

        <nav style={{ marginBottom: 20 }}>
          <Link to="/">Home</Link> |{" "}
          <Link to="/txs">Transactions</Link> |{" "}
          <Link to="/attacks">Attacks</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/txs" element={<Transactions />} />
          <Route path="/attacks" element={<Attacks />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
