"use client";
import { useEffect, useRef, useState } from "react";
import { reels, stills } from "@/content/site";
import Label from "./Label";
import Reveal, { Lines } from "./Reveal";
import { Figure } from "./Media";
import Arrow from "./Arrow";

export default function Portfolio() {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ a: true, b: false });
  useEffect(() => {
    const el = rail.current; if (!el) return;
    const on = () => setEdge({ a: el.scrollLeft < 8, b: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    on(); el.addEventListener("scroll", on, { passive: true }); return () => el.removeEventListener("scroll", on);
  }, []);
  const go = (d: number) => { const el = rail.current; const c = el?.firstElementChild as HTMLElement | null; el?.scrollBy({ left: d * ((c?.offsetWidth || 300) + 20), behavior: "smooth" }); };
  return (
    <section id="work" className="sec night">
      <div className="wrap">
        <div className="grid">
          <Label id="work">Selected work</Label>
          <Lines className="d2 wk-head" lines={["Reels, UGC", "& campaigns."]} />
          <div className="wk-ctrl">
            <button onClick={() => go(-1)} disabled={edge.a} aria-label="Previous"><span style={{ transform: "scaleX(-1)", display: "inline-flex" }}><Arrow /></span>Prev</button>
            <button onClick={() => go(1)} disabled={edge.b} aria-label="Next">Next<Arrow /></button>
          </div>
        </div>
        <div className="rail" ref={rail} tabIndex={0} aria-label="Reels, scroll sideways"
          onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
          {reels.map((r, i) => <Reveal key={r.title} delay={i * 0.06}><Figure m={r} n={String(i + 1).padStart(2, "0")} /></Reveal>)}
        </div>
        <div className="stills">
          {stills.map((m, i) => <Reveal key={m.title} variant="turn" delay={i * 0.05}><Figure m={m} n={String(i + reels.length + 1).padStart(2, "0")} /></Reveal>)}
        </div>
        <p className="mono lc muted" style={{ marginTop: 40 }}>All frames are placeholders until Simran’s real work is added.</p>
      </div>
    </section>
  );
}
