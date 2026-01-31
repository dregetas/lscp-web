import { useEffect, useState } from "react";
import "./StatsChart.css";

export default function StatsChart() {
  const [stats, setStats] = useState({
    cpu: 0,
    ramUsed: 0,
    ramTotal: 0
  });

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3001");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "stats") {
        setStats(data);
      }
    };

    return () => ws.close();
  }, []);

  return (
    <div className="chart-card">
      <h3>Server Performance (REAL)</h3>

      <p>🧠 CPU: {stats.cpu}%</p>
      <p>💾 RAM: {stats.ramUsed} / {stats.ramTotal} GB</p>
    </div>
  );
}
