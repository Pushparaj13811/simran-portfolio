"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { profile } from "@/content/site";
import Arrow from "./Arrow";

const KEY = "sb-cover-opened";

/** The book touch: a cloth-bound cover that parts at the spine like a
 *  gatefold and swings open toward the reader, revealing the site.
 *  Plays once per session; "Close the book" in the footer replays it. */
export default function Cover() {
  const [state, setState] = useState<"closed" | "done">("closed");
  const root = useRef<HTMLDivElement>(null);
  const L = useRef<HTMLDivElement>(null);
  const R = useRef<HTMLDivElement>(null);
  const opening = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const ready = () => document.documentElement.classList.add("ready");
  const finish = useCallback(() => {
    setState("done");
    opening.current = false;
    document.documentElement.classList.remove("lock");
    ready();
    try { sessionStorage.setItem(KEY, "1"); } catch {}
  }, []);

  const open = useCallback(async () => {
    if (opening.current) return;
    opening.current = true;
    window.clearTimeout(timer.current);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !L.current || !R.current) {
      if (root.current) await animate(root.current, { opacity: [1, 0] }, { duration: 0.35 });
      finish();
      return;
    }
    const opts = { duration: 1.55, ease: [0.7, 0, 0.2, 1] as const };
    window.setTimeout(ready, 520);
    await Promise.all([
      animate(L.current, { rotateY: [0, -112], filter: ["brightness(1)", "brightness(0.45)"] }, opts),
      animate(R.current, { rotateY: [0, 112], filter: ["brightness(1)", "brightness(0.45)"] }, opts),
    ]);
    finish();
  }, [finish]);

  const arm = useCallback((delay: number) => {
    document.documentElement.classList.add("lock");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(open, delay);
  }, [open]);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) finish(); else arm(1700);
    const replay = () => {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.classList.remove("ready");
      if (L.current) L.current.style.transform = "none";
      if (R.current) R.current.style.transform = "none";
      if (L.current) L.current.style.filter = "none";
      if (R.current) R.current.style.filter = "none";
      if (root.current) root.current.style.opacity = "1";
      opening.current = false;
      setState("closed");
      arm(1500);
    };
    const key = (e: KeyboardEvent) => { if (!opening.current && !root.current?.classList.contains("done") && (e.key === "Enter" || e.key === " " || e.key === "Escape")) open(); };
    window.addEventListener("replay-cover", replay);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("replay-cover", replay); window.removeEventListener("keydown", key); window.clearTimeout(timer.current); };
  }, [arm, finish, open]);

  const face = (
    <div className="cover-inner">
      <div className="cover-top"><span>A portfolio in seven chapters</span><span>{profile.location} · 2026</span></div>
      <h2 className="cover-name">Simran <em>Bohara</em></h2>
      <div className="cover-foot">
        <p>{profile.tagline}</p>
        <button className="cover-open" onClick={open} tabIndex={-1}>Open my story <Arrow /></button>
      </div>
      <div className="cover-band" />
    </div>
  );

  return (
    <div ref={root} className={`cover-intro ${state === "done" ? "done" : ""}`} onClick={open} role="dialog" aria-label="Cover — press Enter to open">
      <div ref={L} className="cover-half l">{face}</div>
      <div ref={R} className="cover-half r" aria-hidden="true">{face}</div>
      <div className="spine" aria-hidden="true" />
      {state === "closed" && <div className="cover-load" aria-hidden="true"><i /></div>}
    </div>
  );
}
