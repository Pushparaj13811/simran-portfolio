"use client";
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/** Adds `.in` when the element scrolls into view. variant: rise | turn | none (children use .mask). */
export default function Reveal({ as: Tag = "div", variant = "rise", delay = 0, className = "", children }: {
  as?: ElementType; variant?: "rise" | "turn" | "none"; delay?: number; className?: string; children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [on, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`${variant === "none" ? "" : variant} ${on ? "in" : ""} ${className}`} style={{ ["--d" as string]: `${delay}s` }}>{children}</Tag>;
}

/** Headline whose lines slide up from a mask. Pass lines as an array. */
export function Lines({ lines, as: Tag = "h2", className = "", step = 0.07 }: { lines: ReactNode[]; as?: ElementType; className?: string; step?: number }) {
  return (
    <Reveal as={Tag} variant="none" className={className}>
      {lines.map((l, i) => <span className="mask" key={i}><span style={{ ["--d" as string]: `${i * step}s` }}>{l}</span></span>)}
    </Reveal>
  );
}
