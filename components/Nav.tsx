"use client";
import { useEffect, useRef, useState } from "react";
import { chapters, profile } from "@/content/site";
import Arrow from "./Arrow";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState<string | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  // running head: which chapter is under the reading line
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setCur(e.target.getAttribute("data-chapter"));
    }, { rootMargin: "-45% 0px -54% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("lock", open);
    if (open) closeBtn.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { setOpen(false); opener.current?.focus(); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const c = chapters.find((x) => x.id === cur);

  return (
    <>
      <header className="nav">
        <a className="mark" href="#top" aria-label={`${profile.name} — back to top`}><span className="sb">sb</span>Simran Bohara</a>
        <p className={`runhead ${c ? "" : "hide"}`} aria-hidden="true">{c ? <><em>{c.n}.</em>{c.label}</> : " "}</p>
        <div className="nav-r">
          <a className="pill solid hide-s" href="#contact">Let’s talk <Arrow /></a>
          <button ref={opener} className="pill" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="contents">
            Contents <span className="burger" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>

      <div id="contents" className={`toc ${open ? "open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="toc-scrim" onClick={() => setOpen(false)} />
        <nav className="toc-page" aria-label="Contents">
          <button ref={closeBtn} className="toc-close" onClick={() => setOpen(false)} aria-label="Close contents">×</button>
          <h2>Contents</h2>
          <ol className="toc-list">
            {chapters.map((ch, i) => (
              <li key={ch.id}>
                <a href={`#${ch.id}`} onClick={() => setOpen(false)}>
                  <span className="n">{ch.n}.</span><span className="t">{ch.label}</span><span className="p">{String(i * 2 + 3).padStart(2, "0")}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="toc-foot">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>{profile.location}</span>
          </div>
        </nav>
      </div>
    </>
  );
}
