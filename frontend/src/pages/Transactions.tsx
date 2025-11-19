import { useEffect, useState } from "react";

export default function Transactions() {
  const [txs, setTxs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/txs")
      .then(res => res.json())
      .then(setTxs);
  }, []);

  return (
    <div>
      <h2>All Transactions</h2>
      <pre>{JSON.stringify(txs, null, 2)}</pre>
    </div>
  );
}
