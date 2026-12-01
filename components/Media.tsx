"use client";
import { useEffect, useRef, useState } from "react";
import type { Media as M } from "@/content/site";

/** Images load lazily with a soft fade. Videos autoplay muted while on screen
 *  and pause when off screen (or follow `inView` when the parent controls it).
 *  Items without `src` render as a layout frame with crop marks. */
/** Intrinsic size: from the image URL (w/h params) or, failing that, from the ratio. */
function dims(m: M): { w: number; h: number } {
  const [a, b] = m.ratio.split("/").map((x) => parseFloat(x));
  try {
    const u = new URL(m.src || "", "https://x.invalid");
    const w = Number(u.searchParams.get("w")), h = Number(u.searchParams.get("h"));
    if (w && h) return { w, h };
    if (w) return { w, h: Math.round((w * b) / a) };
  } catch {}
  return { w: 1200, h: Math.round((1200 * b) / a) };
}

/** srcset for Unsplash URLs: same crop at smaller widths. */
function srcSet(src: string, w: number, h: number) {
  if (!src.includes("images.unsplash.com")) return undefined;
  return [480, 800, 1200, 1600].filter((x) => x < w).concat(w).map((x) => {
    const u = new URL(src); u.searchParams.set("w", String(x)); u.searchParams.set("h", String(Math.round((x * h) / w)));
    return `${u.toString()} ${x}w`;
  }).join(", ");
}

export default function Media({ m, inView, className = "", eager, sizes = "(max-width: 860px) 92vw, 40vw" }: { m: M; inView?: boolean; className?: string; eager?: boolean; sizes?: string }) {
  const { w, h } = dims(m);
  const box = useRef<HTMLDivElement>(null);
  const v = useRef<HTMLVideoElement>(null);
  const im = useRef<HTMLImageElement>(null);
  const [seen, setSeen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const ph = !m.src;

  // own visibility tracking unless the parent passes inView
  useEffect(() => {
    if (inView !== undefined || !box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: "120px 0px" });
    io.observe(box.current); return () => io.disconnect();
  }, [inView]);

  // an image can finish loading before React attaches onLoad
  useEffect(() => { if (im.current?.complete && im.current.naturalWidth) setLoaded(true); }, []);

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
        <video ref={v} src={m.src} poster={m.poster || undefined} muted loop playsInline preload="none" width={w} height={h}
          aria-label={m.alt || m.title} onLoadedData={() => setLoaded(true)} />
      )}
      {!ph && m.kind === "image" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={im} src={m.src} srcSet={srcSet(m.src!, w, h)} sizes={sizes} width={w} height={h} alt={m.alt || m.title} loading={eager ? "eager" : "lazy"} decoding="async" onLoad={() => setLoaded(true)} />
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
export function Figure({ m, n, inView, sizes }: { m: M; n?: string; inView?: boolean; sizes?: string }) {
  const cap = <figcaption className="mono lc muted"><span>{n ? `${n}  ` : ""}{m.title}</span><span>{m.href ? "Watch ↗" : m.meta}</span></figcaption>;
  return (
    <figure className="fig">
      {m.href ? (
        <a className="fig-link" href={m.href} target="_blank" rel="noopener noreferrer" aria-label={`${m.title}, ${m.meta}. Watch on Instagram`}>
          <Media m={m} inView={inView} sizes={sizes} />
          <span className="fig-play" aria-hidden="true" />
        </a>
      ) : <Media m={m} inView={inView} sizes={sizes} />}
      {cap}
      {m.href && <p className="mono lc muted fig-sub">{m.meta}</p>}
    </figure>
  );
}
