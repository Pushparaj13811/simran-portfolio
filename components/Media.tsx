"use client";
import { useEffect, useRef, useState } from "react";
import type { Media as M } from "@/content/site";

/** Images load lazily with a soft fade. Videos autoplay muted while on screen
 *  and pause when off screen (or follow `inView` when the parent controls it).
 *  Items without `src` render as a layout frame with crop marks. */
export default function Media({ m, inView, className = "", eager }: { m: M; inView?: boolean; className?: string; eager?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const v = useRef<HTMLVideoElement>(null);
  const [seen, setSeen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const ph = !m.src;

  // own visibility tracking unless the parent passes inView
  useEffect(() => {
    if (inView !== undefined || !box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: "120px 0px" });
    io.observe(box.current); return () => io.disconnect();
  }, [inView]);

  const active = inView ?? seen;
  useEffect(() => {
    const el = v.current; if (!el) return;
    if (active && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
    else el.pause();
  }, [active]);

  return (
    <div
      ref={box}
      className={`media ${ph ? "ph" : ""} ${loaded ? "ok" : ""} ${className}`}
      style={{ aspectRatio: m.ratio, ["--t1" as string]: m.tone[0], ["--t2" as string]: m.tone[1] }}
      role={ph ? "img" : undefined}
      aria-label={ph ? `${m.title}, placeholder` : undefined}
    >
      {!ph && m.kind === "video" && (
        <video ref={v} src={m.src} poster={m.poster || undefined} muted loop playsInline preload="none"
          aria-label={m.alt || m.title} onLoadedData={() => setLoaded(true)} />
      )}
      {!ph && m.kind === "image" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={m.src} alt={m.alt || m.title} loading={eager ? "eager" : "lazy"} decoding="async" onLoad={() => setLoaded(true)} />
      )}
      {ph && (
        <span className="ph-cap" aria-hidden="true">
          {m.kind === "video" && <span className="x" />}
          <span className="mono">{m.title}</span>
          <span className="mono">{m.meta}</span>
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
      <figcaption className="mono lc muted"><span>{n ? `${n}  ` : ""}{m.title}</span><span>{m.meta}</span></figcaption>
    </figure>
  );
}
