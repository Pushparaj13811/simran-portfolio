"use client";
import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";

/** Words come up to full ink as they're read. */
export default function Words({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const w = text.split(" ");
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setLit(Math.round(v * w.length)));
  return <p ref={ref} className="words" aria-label={text}>{w.map((x, i) => <span key={i} aria-hidden="true" className={i < lit ? "lit" : ""}>{x} </span>)}</p>;
}
