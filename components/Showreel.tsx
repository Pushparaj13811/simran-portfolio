"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { showreel } from "@/content/site";
import Media from "./Media";

/** The frame opens to full screen as you scroll, pushing the words apart. */
export default function Showreel() {
  const ref = useRef<HTMLElement>(null);
  const vp = useRef({ w: 1440, h: 900 });
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const s = () => { vp.current = { w: innerWidth, h: innerHeight }; };
    s(); addEventListener("resize", s); return () => removeEventListener("resize", s);
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const t = useTransform(p, [0.04, 0.72], [0, 1], { clamp: true });
  const w0 = () => (vp.current.w < 860 ? vp.current.w * 0.46 : vp.current.w * 0.26);
  const width = useTransform(t, (v) => w0() + (vp.current.w - w0()) * v);
  const height = useTransform(t, (v) => { const h0 = w0() * 0.5625; return h0 + (vp.current.h - h0) * v; });
  const fade = useTransform(t, [0.5, 0.85], [1, 0]);
  useMotionValueEvent(p, "change", (v) => setPlay(v > 0.12 && v < 0.98));
  return (
    <section ref={ref} className="reel" aria-label="Showreel">
      <div className="reel-stick">
        <motion.div className="reel-words" style={{ opacity: fade }} aria-hidden="true">
          <span>Reel</span>
          <motion.span className="gap" style={{ width, marginInline: "2vw" }} />
          <span>2026</span>
        </motion.div>
        <motion.div className="reel-frame" style={{ width, height }}>
          <Media m={showreel} inView={play} />
        </motion.div>
        <div className="reel-foot mono"><span>(Showreel)</span><span>Scroll</span></div>
      </div>
    </section>
  );
}
