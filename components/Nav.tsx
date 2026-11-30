"use client";
import { useEffect, useRef, useState } from "react";
import { chapters, profile } from "@/content/site";
import Clock from "./Clock";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.classList.toggle("lock", open);
    if (open) closeBtn.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { setOpen(false); opener.current?.focus(); } };
    window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className="nav">
        <div className="wrap grid">
          <a className="brand" href="#top">Simran Bohara</a>
          <span className="n2 mono">Marketing, content &amp; UGC</span>
          <span className="n3 mono"><Clock /></span>
          <nav className="n4" aria-label="Primary">
            <button ref={opener} onClick={() => setOpen(true)} aria-expanded={open} aria-controls="index">Index</button>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <div id="index" className={`index ${open ? "open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="index-scrim" onClick={() => setOpen(false)} />
        <nav className="index-page" aria-label="Index">
          <div className="index-top"><span className="mono">Index</span><button ref={closeBtn} onClick={() => setOpen(false)}>Close</button></div>
          <ol className="index-list">
            {chapters.map((c) => (
              <li key={c.id}><a href={`#${c.id}`} onClick={() => setOpen(false)}><span className="mono">({c.n})</span><span className="t">{c.label}</span><span className="mono">→</span></a></li>
            ))}
          </ol>
          <div className="index-foot mono lc"><a href={`mailto:${profile.email}`}>{profile.email}</a><span>{profile.location}</span></div>
        </nav>
      </div>
    </>
  );
}
