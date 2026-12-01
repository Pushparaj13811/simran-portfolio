"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { profile } from "@/content/site";
import Label from "./Label";
import { Lines } from "./Reveal";
import FitText from "./FitText";
import Clock from "./Clock";

/** The back cover. */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const home = usePathname() === "/";
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {} };
  return (
    <footer id="contact" className="back">
      <div className="wrap">
        <div className="grid">
          <Label id="contact" />
          <Lines className="d1 back-title" lines={["Have a product", "worth talking about?"]} />
          <div className="mail">
            <a href={`mailto:${profile.email}?subject=Let%E2%80%99s%20work%20together`}>{profile.email}</a>
            <button onClick={copy} aria-live="polite">{copied ? "Copied ✓" : "Copy email"}</button>
          </div>
          <dl className="cdl">
            <div><dt className="mono" style={{ opacity: 0.6 }}>LinkedIn</dt><dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Simran Bohara ↗</a></dd></div>
            <div><dt className="mono" style={{ opacity: 0.6 }}>Based in</dt><dd>{profile.location}</dd></div>
            <div><dt className="mono" style={{ opacity: 0.6 }}>Local time</dt><dd><Clock prefix="" /></dd></div>
            <div><dt className="mono" style={{ opacity: 0.6 }}>Socials</dt><dd>{profile.socials.length ? profile.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" style={{ marginRight: 14 }}>{s.label} ↗</a>) : <span style={{ opacity: 0.6 }}>Coming soon</span>}</dd></div>
          </dl>
        </div>
        <div className="back-fit"><FitText text="Simran Bohara" /></div>
        <div className="back-foot mono">
          <span>© 2026 {profile.name}</span>
          <span>Every brand has a story. Most are waiting for the right teller.</span>
          {home ? <button className="mono" onClick={() => window.dispatchEvent(new Event("replay-cover"))}>Close the book ↑</button> : <a className="mono" href="/">Back to the start ↑</a>}
        </div>
      </div>
    </footer>
  );
}
