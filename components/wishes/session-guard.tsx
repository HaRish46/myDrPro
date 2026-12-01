"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LOGIN_PATH, PORTAL_IDLE_TIMEOUT_MS, PORTAL_PATH } from "@/lib/constants/navigation";

const ACTIVITY_EVENTS = ["pointermove", "pointerdown", "keydown", "scroll", "wheel", "touchstart"] as const;

export function SessionGuard() {
  const router = useRouter();

  useEffect(() => {
    fetch(`${PORTAL_PATH}/session`, { method: "DELETE", keepalive: true }).catch(() => {});

    let lastActivity = Date.now();
    const onActivity = () => {
      lastActivity = Date.now();
    };
    ACTIVITY_EVENTS.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));
    const timer = setInterval(() => {
      if (Date.now() - lastActivity > PORTAL_IDLE_TIMEOUT_MS) router.replace(`${LOGIN_PATH}?reason=timeout`);
    }, 5000);

    return () => {
      ACTIVITY_EVENTS.forEach((e) => window.removeEventListener(e, onActivity));
      clearInterval(timer);
    };
  }, [router]);

  return null;
}
