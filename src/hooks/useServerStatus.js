import { useEffect, useState, useRef } from "react";
// import { invoke } from "@tauri-apps/api/core";

export function useServerStatus() {
  const [status, setStatus] = useState("offline");
  const isMountedRef = useRef(true);

  async function fetchStatus() {
    try {
      const res = await invoke("get_status");
      if (isMountedRef.current) {
        setStatus(res);
      }
      return res;
    } catch (error) {
      console.error("Failed to fetch status:", error);
      return null;
    }
  }

  async function startServer() {
    try {
      await invoke("start_server");
      await fetchStatus();
    } catch (error) {
      console.error("Failed to start server:", error);
    }
  }

  async function stopServer() {
    try {
      await invoke("stop_server");
      await fetchStatus();
    } catch (error) {
      console.error("Failed to stop server:", error);
    }
  }

  async function restartServer() {
    try {
      await invoke("restart_server");
      await fetchStatus();
    } catch (error) {
      console.error("Failed to restart server:", error);
    }
  }

  useEffect(() => {
    isMountedRef.current = true;
    fetchStatus();

    const interval = setInterval(fetchStatus, 2000);

    return () => {
      isMountedRef.current = false;
      clearInterval(interval);
    };
  }, []);

  return {
    status,
    fetchStatus,
    startServer,
    stopServer,
    restartServer,
  };
}
