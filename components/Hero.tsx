"use client";
import { useEffect, useState } from "react";
import { profile, reels } from "@/content/site";
import Media from "./Media";
import Clock from "./Clock";
import Arrow from "./Arrow";

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % reels.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <p className="badge"><i aria-hidden="true" />{profile.availability}</p>
      <div className="hero-card" aria-hidden="true">
        <Media m={{ ...reels[0], title: "Your best reel", meta: "9:16" }} />
      </div>
      <div className="wrap">
        <h1 className="hero-title">
          <span className="ln"><span style={{ ["--d" as string]: "0s" }}>Stories</span></span>
          <span className="ln"><span style={{ ["--d" as string]: "0.08s" }}>
            <span className="chip-media" aria-hidden="true">
              {reels.map((r, k) => (
                <span key={r.title} className={k === i ? "on" : ""} style={{ background: `linear-gradient(160deg, ${r.tone[0]}, ${r.tone[1]})` }} />
              ))}
            </span>
            with a job
          </span></span>
          <span className="ln"><span style={{ ["--d" as string]: "0.16s" }}>to <em>do.</em></span></span>
        </h1>
        <div className="hero-sub">
          <p>Simran Bohara — marketing, content and UGC from Kathmandu. Creative that knows what it’s for, written by someone who also has to hit the sales target.</p>
          <a className="pill solid" href="#portfolio">See the work <Arrow /></a>
        </div>
        <div className="hero-meta">
          <span>Marketing · Content · UGC</span>
          <span className="c"><i aria-hidden="true" />Scroll</span>
          <span className="r"><Clock /></span>
        </div>
      </div>
    </section>
  );
}
