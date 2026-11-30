"use client";
import { useEffect, useRef } from "react";

/** Sets font-size so the text exactly fills its container's width. */
export default function FitText({ text, className = "", as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h1" | "h2" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || !el.parentElement) return;
    const parent = el.parentElement;
    const fit = () => {
      el.style.fontSize = "100px";
      const cs = getComputedStyle(parent);
      const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const w = el.getBoundingClientRect().width;
      if (w) el.style.fontSize = `${(avail / w) * 100 * 0.995}px`;
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(parent);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);
  return <Tag ref={ref as never} className={`fit ${className}`}>{text}</Tag>;
}
