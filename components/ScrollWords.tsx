"use client";
import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";

/** Words light up as the reader scrolls through them — like a line being read. */
export default function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setLit(Math.round(v * words.length)));
  return (
    <p ref={ref} className="words" aria-label={text}>
      {words.map((w, i) => <span key={i} aria-hidden="true" className={i < lit ? "lit" : ""}>{w} </span>)}
    </p>
  );
}
