import { useEffect, useState } from "react";
import "./OnlinePlayers.css";

export default function OnlinePlayers() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3001");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "players") {
        setPlayers(data.players);
      }
    };

    return () => ws.close();
  }, []);

  return (
    <div className="players-card">
      <h3>Online Players</h3>

      {players.length === 0 ? (
        <p className="no-players">No players online</p>
      ) : (
        <ul className="players-list">
          {players.map((p, i) => (
            <li key={i}>
              <span className="avatar">🟢</span>
              {p}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
