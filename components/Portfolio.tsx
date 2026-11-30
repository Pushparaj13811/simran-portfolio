"use client";
import { useEffect, useRef, useState } from "react";
import { reels, stills } from "@/content/site";
import Chapter from "./Chapter";
import Reveal from "./Reveal";
import Media from "./Media";
import Arrow from "./Arrow";

export default function Portfolio() {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = rail.current; if (!el) return;
    const on = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    on(); el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);
  const go = (d: number) => {
    const el = rail.current; if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: d * ((card?.offsetWidth || 300) + 20), behavior: "smooth" });
  };

  return (
    <section id="portfolio" data-chapter="portfolio" className="band night">
      <div className="wrap">
        <Chapter n="iv" label="Creative portfolio" />
        <div className="pf-head">
          <Reveal as="h2" className="h-l">Made for <em>the scroll.</em></Reveal>
          <div className="pf-ctrl">
            <button className="circle" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous reels"><Arrow dir="left" /></button>
            <button className="circle" onClick={() => go(1)} disabled={edge.end} aria-label="Next reels"><Arrow /></button>
          </div>
        </div>
        <div
          className="rail" ref={rail} tabIndex={0} aria-label="Reels and UGC, scrollable"
          onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}
        >
          {reels.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.07}><Media m={r} className="fold" /></Reveal>
          ))}
        </div>
        <div className="stills">
          {stills.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.07}><Media m={m} className="fold" /></Reveal>
          ))}
        </div>
        <p className="pf-note">Every frame in this chapter is a placeholder, waiting for Simran’s real reels, UGC and campaign work.</p>
      </div>
    </section>
  );
}
