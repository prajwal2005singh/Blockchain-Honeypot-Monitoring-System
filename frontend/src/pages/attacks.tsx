import { useEffect, useState } from "react";

export default function Attacks() {
  const [attacks, setAttacks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/attacks")
      .then(res => res.json())
      .then(setAttacks);
  }, []);

  return (
    <div>
      <h2>Detected Attacks</h2>
      <pre>{JSON.stringify(attacks, null, 2)}</pre>
    </div>
  );
}
