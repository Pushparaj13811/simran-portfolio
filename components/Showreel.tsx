"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { showreel } from "@/content/site";
import Media from "./Media";

/** "Watch [frame] the work" — the frame opens to full screen as you scroll,
 *  pushing the words apart like a spread being pulled open. */
export default function Showreel() {
  const ref = useRef<HTMLElement>(null);
  const size = useRef({ w: 1440, h: 900 });
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const set = () => { size.current = { w: window.innerWidth, h: window.innerHeight }; };
    set(); window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const t = useTransform(p, [0.05, 0.7], [0, 1], { clamp: true });
  const startW = () => (size.current.w < 640 ? size.current.w * 0.42 : size.current.w * 0.3);
  const width = useTransform(t, (v) => startW() + (size.current.w - startW()) * v);
  const height = useTransform(t, (v) => { const h0 = startW() * 0.62; return h0 + (size.current.h - h0) * v; });
  const radius = useTransform(t, [0, 1], [6, 0]);
  const wordOpacity = useTransform(t, [0.45, 0.8], [1, 0]);
  useMotionValueEvent(p, "change", (v) => setPlaying(v > 0.15 && v < 0.98));

  return (
    <section ref={ref} className="reel" aria-label="Showreel">
      <div className="reel-sticky">
        <motion.div className="reel-words" style={{ opacity: wordOpacity }} aria-hidden="true">
          <span>Watch</span>
          <motion.span className="gap" style={{ width, marginInline: 24 }} />
          <span>the <em>work</em></span>
        </motion.div>
        <motion.div className="reel-frame" style={{ width, height, borderRadius: radius }}>
          <Media m={showreel} inView={playing} />
        </motion.div>
        <div className="reel-foot"><span>[ showreel ]</span><span>Scroll to open</span></div>
      </div>
    </section>
  );
}
