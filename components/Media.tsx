"use client";
import { useEffect, useRef } from "react";
import type { Media as M } from "@/content/site";

/** Real media when `src` is set; otherwise a layout-dummy frame with crop
 *  marks and a caption, so empty slots read as deliberate, not fake. */
export default function Media({ m, inView, className = "" }: { m: M; inView?: boolean; className?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const ph = !m.src;
  useEffect(() => {
    const el = v.current; if (!el || inView === undefined) return;
    if (inView && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {}); else el.pause();
  }, [inView]);
  const hover = m.kind === "video" && inView === undefined;
  return (
    <div
      className={`media ${ph ? "ph" : ""} ${className}`}
      style={{ aspectRatio: m.ratio, ["--t1" as string]: m.tone[0], ["--t2" as string]: m.tone[1] }}
      onPointerEnter={hover ? () => v.current?.play().catch(() => {}) : undefined}
      onPointerLeave={hover ? () => v.current?.pause() : undefined}
      role={ph ? "img" : undefined}
      aria-label={ph ? `${m.title} — placeholder` : undefined}
    >
      {!ph && m.kind === "video" && <video ref={v} src={m.src} poster={m.poster || undefined} muted loop playsInline preload="none" aria-label={m.alt || m.title} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {!ph && m.kind === "image" && <img src={m.src} alt={m.alt || m.title} loading="lazy" decoding="async" />}
      {ph && (
        <span className="ph-cap" aria-hidden="true">
          {m.kind === "video" && <span className="x" />}
          <span className="mono">{m.title}</span>
          <span className="mono">{m.meta} — placeholder</span>
        </span>
      )}
    </div>
  );
}

/** Media with an editorial caption underneath. */
export function Figure({ m, n, inView }: { m: M; n?: string; inView?: boolean }) {
  return (
    <figure className="fig">
      <Media m={m} inView={inView} />
      <figcaption className="mono lc muted"><span>{n ? `${n} — ` : ""}{m.title}</span><span>{m.meta}</span></figcaption>
    </figure>
  );
}
