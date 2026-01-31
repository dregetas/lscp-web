import { useEffect, useState, useRef } from "react";
// import { invoke } from "@tauri-apps/api/core";

export function useServerUptime() {
  const [uptime, setUptime] = useState(0);
  const isMountedRef = useRef(true);

  async function fetchUptime() {
    try {
      const res = await invoke("get_uptime");
      if (isMountedRef.current) {
        setUptime(Number(res));
      }
    } catch (error) {
      console.error("Failed to fetch uptime:", error);
    }
  }

  useEffect(() => {
    isMountedRef.current = true;
    fetchUptime();

    const interval = setInterval(fetchUptime, 1000);

    return () => {
      isMountedRef.current = false;
      clearInterval(interval);
    };
  }, []);

  return { uptime };
}
