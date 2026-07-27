"use client";

import { useState, useEffect } from "react";
import { inventory } from "@/lib/api";

export function useApiHealth() {
  const [connected, setConnected] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let mounted = true;
    let interval: NodeJS.Timeout;

    const check = async () => {
      try {
        const res = await inventory.health();
        if (mounted) {
          setConnected(res.status === "ok");
          setChecking(false);
        }
      } catch {
        if (mounted) {
          setConnected(false);
          setChecking(false);
        }
      }
    };

    check();
    interval = setInterval(check, 30000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return { connected, checking };
}
