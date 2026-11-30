"use client";
import { useEffect, useRef } from "react";
import type { Media as M } from "@/content/site";

type Props = { m: M; inView?: boolean; caption?: boolean; className?: string; priority?: boolean };

/** Real media when `src` is set, otherwise a labelled, art-directed placeholder.
 *  Videos never preload; they play on hover/focus, or while `inView` is true. */
export default function Media({ m, inView, caption = true, className = "", priority }: Props) {
  const v = useRef<HTMLVideoElement>(null);
  const isPh = !m.src;

  useEffect(() => {
    const el = v.current;
    if (!el || inView === undefined) return;
    if (inView && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
    else el.pause();
  }, [inView]);

  const play = () => v.current?.play().catch(() => {});
  const stop = () => { if (inView === undefined) v.current?.pause(); };

  return (
    <div
      className={`media ${isPh ? "ph" : ""} ${className}`}
      style={{ aspectRatio: m.ratio, ["--t1" as string]: m.tone[0], ["--t2" as string]: m.tone[1] }}
      onPointerEnter={m.kind === "video" ? play : undefined}
      onPointerLeave={m.kind === "video" ? stop : undefined}
      role={isPh ? "img" : undefined}
      aria-label={isPh ? `${m.title} — placeholder` : undefined}
    >
      {!isPh && m.kind === "video" && (
        <video ref={v} src={m.src} poster={m.poster || undefined} muted loop playsInline preload="none" aria-label={m.alt || m.title} />
      )}
      {!isPh && m.kind === "image" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={m.src} alt={m.alt || m.title} loading={priority ? "eager" : "lazy"} decoding="async" />
      )}
      {isPh && <span className="tag">Placeholder</span>}
      {m.kind === "video" && isPh && <span className="play" aria-hidden="true" />}
      {caption && (
        <span className="cap" aria-hidden={isPh ? "true" : undefined}>
          <b>{m.title}</b>
          <span>{m.meta}</span>
        </span>
      )}
    </div>
  );
}
