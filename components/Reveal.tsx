"use client";
import { useEffect, useRef, useState, type ElementType, type ReactNode, type CSSProperties } from "react";

/** Adds `.in` once the element enters the viewport.
 *  variant "turn" = settles like a page turning onto the stack; "lift" = rises. */
export default function Reveal({
  as: Tag = "div", variant = "turn", delay = 0, className = "", children, style,
}: { as?: ElementType; variant?: "turn" | "lift"; delay?: number; className?: string; children: ReactNode; style?: CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`${variant} ${inView ? "in" : ""} ${className}`} style={{ ...style, ["--d" as string]: `${delay}s` }}>
      {children}
    </Tag>
  );
}
