import { useEffect, useState, useRef } from "react";
// import { invoke } from "@tauri-apps/api/core";

export function useServerRam(ramMax = 4096) {
  const [ramUsed, setRamUsed] = useState(0);
  const isMountedRef = useRef(true);

  const ramPercent = Math.min((ramUsed / ramMax) * 100, 100);

  const ramClass =
    ramPercent > 80
      ? "ram-fill danger"
      : ramPercent > 60
      ? "ram-fill warn"
      : "ram-fill";

  async function fetchRam() {
    try {
      const res = await invoke("get_ram_usage");
      if (isMountedRef.current) {
        setRamUsed(Number(res));
      }
    } catch (error) {
      console.error("Failed to fetch RAM usage:", error);
    }
  }

  useEffect(() => {
    isMountedRef.current = true;
    fetchRam();

    const interval = setInterval(fetchRam, 3000);

    return () => {
      isMountedRef.current = false;
      clearInterval(interval);
    };
  }, []);

  return { ramUsed, ramMax, ramPercent, ramClass };
}
