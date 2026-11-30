"use client";
import { useEffect, useState } from "react";
import { profile } from "@/content/site";

/** Live local time in Kathmandu (rendered after mount to avoid hydration mismatch). */
export default function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t ? `${t} in Kathmandu` : "Kathmandu"}</span>;
}
