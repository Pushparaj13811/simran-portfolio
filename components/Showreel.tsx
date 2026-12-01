"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionTemplate } from "motion/react";
import { showreel } from "@/content/site";
import Media from "./Media";

/** The frame opens to full screen as you scroll, pushing the words apart.
 *  Uses clip-path and transforms only, so nothing on the page moves (no layout shift). */
export default function Showreel() {
  const ref = useRef<HTMLElement>(null);
  const vp = useRef({ w: 1440, h: 900, mob: false });
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const s = () => { vp.current = { w: innerWidth, h: innerHeight, mob: innerWidth < 860 }; };
    s(); addEventListener("resize", s); return () => removeEventListener("resize", s);
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const t = useTransform(p, [0.04, 0.72], [0, 1], { clamp: true });
  const box = (v: number) => {
    const { w, h, mob } = vp.current;
    const w0 = mob ? w * 0.46 : w * 0.26, h0 = w0 * 0.5625;
    return { w: w0 + (w - w0) * v, h: h0 + (h - h0) * v };
  };
  const ix = useTransform(t, (v) => (vp.current.w - box(v).w) / 2);
  const iy = useTransform(t, (v) => (vp.current.h - box(v).h) / 2);
  const clip = useMotionTemplate`inset(${iy}px ${ix}px ${iy}px ${ix}px)`;
  const ax = useTransform(t, (v) => -(box(v).w / 2 + vp.current.w * 0.02));
  const bx = useTransform(t, (v) => box(v).w / 2 + vp.current.w * 0.02);
  const fade = useTransform(t, [0.5, 0.85], [1, 0]);
  useMotionValueEvent(p, "change", (v) => setPlay(v > 0.12 && v < 0.98));
  return (
    <section ref={ref} className="reel" aria-label="Showreel">
      <div className="reel-stick">
        <motion.div className="reel-frame" style={{ clipPath: clip }}>
          <Media m={showreel} inView={play} />
        </motion.div>
        <motion.div className="reel-words" style={{ opacity: fade }} aria-hidden="true">
          <motion.span className="w a" style={{ x: ax }}>Reel</motion.span>
          <motion.span className="w b" style={{ x: bx }}>2026</motion.span>
        </motion.div>
        <div className="reel-foot mono"><span>(Showreel)</span><span>Scroll</span></div>
      </div>
    </section>
  );
}
