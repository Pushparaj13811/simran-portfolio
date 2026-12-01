"use client";
import { useRef, useState } from "react";
import { services } from "@/content/site";
import Label from "./Label";
import Reveal, { Lines } from "./Reveal";
import Media from "./Media";

const formats = ["Reels & TikToks", "UGC ads", "Product photography", "Carousels & statics", "Scripts & captions", "Content calendars", "Community management", "Campaign reports"];

export default function Services() {
  const [hot, setHot] = useState<number | null>(null);
  const fl = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => { if (e.pointerType === "mouse" && fl.current) { fl.current.style.left = e.clientX + 170 + "px"; fl.current.style.top = e.clientY + "px"; } };
  const s = services[hot ?? 0];
  return (
    <section id="services" className="sec paper-2">
      <div className="wrap grid">
        <Label id="services" />
        <Lines className="d2 sv-head" lines={["What I do."]} />
        <Reveal className="sv-intro"><p className="body muted">The creative and the commercial, handled by the same person, so the idea and the sales target never drift apart.</p></Reveal>
        <ul className="sv" onPointerMove={move} onPointerLeave={() => setHot(null)}>
          {services.map((x, i) => (
            <li key={x.name} onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)}>
              <span className="n mono muted">({String(i + 1).padStart(2, "0")})</span>
              <h3>{x.name}</h3>
              <p className="d muted">{x.line}</p>
              <p className="g">{x.gets}</p>
            </li>
          ))}
        </ul>
        <div className="formats mono lc muted" aria-label="Formats"><span>(Formats)</span>{formats.map((f) => <span key={f}>{f}</span>)}</div>
      </div>
      <div ref={fl} className={`sv-float ${hot !== null ? "on" : ""}`} aria-hidden="true">
        <Media m={{ kind: "image", title: s.name, meta: "4:5", ratio: "4 / 5", src: s.img, alt: "", tone: s.tone }} sizes="260px" eager />
      </div>
    </section>
  );
}
