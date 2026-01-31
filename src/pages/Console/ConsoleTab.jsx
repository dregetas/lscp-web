import { useEffect, useState, useRef } from "react";
import "./ConsoleTab.css";

export default function Console() {
  const [logs, setLogs] = useState([]);
  const consoleEndRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3001");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "history") {
        setLogs(data.logs);
      }

      if (data.type === "log") {
        setLogs(prev => [
          ...prev,
          `[${data.time}] ${data.message}`
        ]);
      }
    };

    return () => ws.close();
  }, []);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="console-wrapper">
      <div className="console-header">
        <span>Live Server Console</span>
        <span className="status-dot"></span>
      </div>

      <div className="console">
        {logs.map((log, i) => (
          <div key={i} className="log-line">
            {log}
          </div>
        ))}
        <div ref={consoleEndRef} />
      </div>
    </div>
  );
}
