import { useEffect, useState } from "react";

export default function useServerState() {
  const [status, setStatus] = useState("offline"); // online | offline | starting | stopping
  const [players, setPlayers] = useState([]);
  const [ram, setRam] = useState(3.2);
  const [uptime, setUptime] = useState(0);

  // --- МОКОВИЙ "API" (поки що) ---
  useEffect(() => {
    if (status === "online") {
      const interval = setInterval(() => {
        setUptime(u => u + 1);
      }, 60_000); // +1 хвилина кожні 60 сек

      return () => clearInterval(interval);
    }
  }, [status]);

  const startServer = async () => {
    setStatus("starting");

    // імітація запуску
    await new Promise(res => setTimeout(res, 1200));

    setStatus("online");
    setPlayers([
      { name: "Steve", uuid: "Steve" },
      { name: "Alex", uuid: "Alex" }
    ]);
    setUptime(0);
  };

  const stopServer = async () => {
    setStatus("stopping");

    await new Promise(res => setTimeout(res, 900));

    setStatus("offline");
    setPlayers([]);
  };

  const restartServer = async () => {
    await stopServer();
    await startServer();
  };

  return {
    status,
    players,
    ram,
    uptime,
    startServer,
    stopServer,
    restartServer
  };
}
