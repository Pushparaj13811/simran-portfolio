"use client";
import { useEffect, useState } from "react";
import { profile } from "@/content/site";

export default function Clock({ prefix = "KTM" }: { prefix?: string }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone });
    const tick = () => setT(f.format(new Date())); tick();
    const id = window.setInterval(tick, 15000); return () => window.clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{prefix} {t || "--:--"} (UTC+5:45)</span>;
}
