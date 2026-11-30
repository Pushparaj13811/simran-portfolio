"use client";
import { useRef, useState } from "react";
import { services } from "@/content/site";
import Chapter from "./Chapter";
import Reveal from "./Reveal";
import Media from "./Media";

const roman = ["i", "ii", "iii", "iv", "v", "vi", "vii"];
const formats = ["Reels & TikToks", "UGC ads", "Product photography", "Carousels & statics", "Scripts & captions", "Content calendars", "Community replies", "Campaign reports"];

export default function Services() {
  const [hot, setHot] = useState<number | null>(null);
  const fl = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !fl.current) return;
    fl.current.style.left = e.clientX + 150 + "px";
    fl.current.style.top = e.clientY + "px";
  };
  const s = hot !== null ? services[hot] : services[0];

  return (
    <section id="services" data-chapter="services" className="band paper-2">
      <div className="wrap">
        <Chapter n="iii" label="What I do" />
        <div className="svc-head">
          <Reveal as="h2" className="h-l">Seven crafts, <em>one brief.</em></Reveal>
          <p className="lede soft-l" style={{ maxWidth: "22em", margin: 0 }}>The creative side and the business side, in the same pair of hands.</p>
        </div>
        <ul className="svc" onPointerMove={move} onPointerLeave={() => setHot(null)}>
          {services.map((x, i) => (
            <li key={x.name} onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)}>
              <div className="svc-row">
                <span className="n">{roman[i]}</span>
                <h3>{x.name}</h3>
                <p>{x.line}</p>
                <p className="gets"><b>You get</b>{x.gets}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="formats" aria-label="Formats">
          {formats.map((f) => <span key={f}>{f}</span>)}
        </div>
      </div>
      <div ref={fl} className={`svc-float ${hot !== null ? "on" : ""}`} aria-hidden="true">
        <Media m={{ kind: "image", title: s.name, meta: "Sample frame", ratio: "4 / 5", src: "", tone: s.tone }} />
      </div>
    </section>
  );
}
