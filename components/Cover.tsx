"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { profile } from "@/content/site";

const KEY = "sb-cover-opened";

/** The book touch: a cloth cover that parts at the spine and swings open.
 *  Once per session; the footer's "Close the book" replays it. */
export default function Cover() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const L = useRef<HTMLDivElement>(null);
  const R = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const t = useRef<number | undefined>(undefined);

  const ready = () => document.documentElement.classList.add("ready");
  const finish = useCallback(() => {
    busy.current = false; setDone(true);
    document.documentElement.classList.remove("lock"); ready();
    try { sessionStorage.setItem(KEY, "1"); } catch {}
  }, []);

  const open = useCallback(async () => {
    if (busy.current || root.current?.classList.contains("done")) return;
    busy.current = true; window.clearTimeout(t.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !L.current || !R.current) {
      if (root.current) await animate(root.current, { opacity: [1, 0] }, { duration: 0.4 });
      finish(); return;
    }
    const o = { duration: 1.6, ease: [0.72, 0, 0.18, 1] as const };
    window.setTimeout(ready, 600);
    await Promise.all([
      animate(L.current, { rotateY: [0, -110], filter: ["brightness(1)", "brightness(0.4)"] }, o),
      animate(R.current, { rotateY: [0, 110], filter: ["brightness(1)", "brightness(0.4)"] }, o),
    ]);
    finish();
  }, [finish]);

  const arm = useCallback((ms: number) => {
    document.documentElement.classList.add("lock");
    window.clearTimeout(t.current); t.current = window.setTimeout(open, ms);
  }, [open]);

  useEffect(() => {
    let seen = false; try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    if (seen) finish(); else arm(1800);
    const replay = () => {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.classList.remove("ready");
      for (const el of [L.current, R.current]) if (el) { el.style.transform = "none"; el.style.filter = "none"; }
      if (root.current) root.current.style.opacity = "1";
      busy.current = false; setDone(false); arm(1500);
    };
    const key = (e: KeyboardEvent) => { if (["Enter", " ", "Escape"].includes(e.key)) open(); };
    window.addEventListener("replay-cover", replay); window.addEventListener("keydown", key);
    return () => { window.removeEventListener("replay-cover", replay); window.removeEventListener("keydown", key); window.clearTimeout(t.current); };
  }, [arm, finish, open]);

  const face = (
    <div className="cover-face">
      <div className="cover-top mono"><span>Portfolio — Vol. 01</span><span>{profile.location}</span></div>
      <div className="cover-mid">
        <span className="t it">{profile.tagline}</span>
        <h2 className="cover-name">Simran Bohara</h2>
      </div>
      <div className="cover-band" />
      <div className="cover-bot mono"><span>Marketing · Content · UGC</span><span>Click to open</span></div>
    </div>
  );

  return (
    <div ref={root} className={`cover ${done ? "done" : ""}`} onClick={open} role="dialog" aria-label="Cover. Press Enter to open.">
      <div ref={L} className="cover-half l">{face}</div>
      <div ref={R} className="cover-half r" aria-hidden="true">{face}</div>
      <div className="cover-spine" aria-hidden="true" />
      {!done && <div className="cover-load" aria-hidden="true" />}
    </div>
  );
}
