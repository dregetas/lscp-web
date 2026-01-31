import { useEffect, useState, useRef } from "react";
// import { invoke } from "@tauri-apps/api/core";
// import { listen } from "@tauri-apps/api/event";

export function useServerPlayers(status) {
  const [players, setPlayers] = useState("0/0");
  const [playerNotification, setPlayerNotification] = useState(null);
  const isMountedRef = useRef(true);

  const parseOnline = (p) => {
    const n = Number(p.split("/")[0]);
    return isNaN(n) ? 0 : n;
  };

  function showPlayerNotification(message, type) {
    if (!isMountedRef.current) return;

    setPlayerNotification({ message, type });
    setTimeout(() => {
      if (isMountedRef.current) {
        setPlayerNotification(null);
      }
    }, 3000);
  }

  async function requestPlayers() {
    try {
      await invoke("request_players");
    } catch (error) {
      console.error("Failed to request players:", error);
    }
  }

  async function fetchPlayers() {
    try {
      const res = await invoke("get_players");
      if (isMountedRef.current) {
        setPlayers(res);
      }
    } catch (error) {
      console.error("Failed to fetch players:", error);
    }
  }

  useEffect(() => {
    isMountedRef.current = true;
    fetchPlayers();

    const listeners = [];

    listeners.push(
      listen("players-update", (event) => {
        const newCount = event.payload;

        setPlayers((prev) => {
          const newOnline = parseOnline(newCount);
          const oldOnline = parseOnline(prev);

          if (newOnline > oldOnline) {
            showPlayerNotification("Player joined!", "join");
          } else if (newOnline < oldOnline) {
            showPlayerNotification("Player left", "leave");
          }

          return newCount;
        });
      })
    );

    listeners.push(
      listen("server-log", (event) => {
        const log = event.payload;

        const joinMatch = log.match(/([\w\d_]+)\s+joined the game/);
        if (joinMatch) {
          showPlayerNotification(`${joinMatch[1]} joined!`, "join");
        }

        const leaveMatch = log.match(/([\w\d_]+)\s+left the game/);
        if (leaveMatch) {
          showPlayerNotification(`${leaveMatch[1]} left`, "leave");
        }
      })
    );

    const initialFetch = setTimeout(() => {
      if (status === "online") {
        requestPlayers();
      }
    }, 500);

    return () => {
      isMountedRef.current = false;
      clearTimeout(initialFetch);

      Promise.all(listeners).then((unlisteners) =>
        unlisteners.forEach((u) => u())
      );
    };
  }, [status]);

  return {
    players,
    playerNotification,
    requestPlayers,
  };
}
