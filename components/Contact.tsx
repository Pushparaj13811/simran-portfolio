"use client";
import { useState } from "react";
import { profile } from "@/content/site";
import Chapter from "./Chapter";
import Reveal from "./Reveal";
import Clock from "./Clock";
import Arrow from "./Arrow";

/** The back cover: contact, colophon and a way to close the book. */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); }
  };
  return (
    <footer id="contact" data-chapter="contact" className="back">
      <div className="back-band" aria-hidden="true" />
      <div className="wrap">
        <Chapter n="vii" label="Let’s collaborate" />
        <Reveal as="h2" className="back-title">Have a product <em>worth talking about?</em></Reveal>
        <div className="back-grid">
          <div>
            <div className="mail">
              <a href={`mailto:${profile.email}?subject=Let%E2%80%99s%20work%20together`}>{profile.email}</a>
              <button className="pill" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy email"}</button>
            </div>
            <div className="fit" aria-label="Good fits">
              {["UGC videos", "Brand collaborations", "Social media management", "Campaigns", "Marketing roles"].map((f) => <span key={f}>{f}</span>)}
            </div>
          </div>
          <dl className="contact-list">
            <div><dt>LinkedIn</dt><dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Simran Bohara ↗</a></dd></div>
            <div><dt>Studio</dt><dd>{profile.location}</dd></div>
            <div><dt>Local time</dt><dd><Clock /></dd></div>
            <div><dt>Socials</dt><dd>{profile.socials.length ? profile.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" style={{ marginRight: 14 }}>{s.label} ↗</a>) : <span style={{ opacity: 0.6 }}>Instagram &amp; TikTok coming soon</span>}</dd></div>
          </dl>
        </div>
        <div className="colophon">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="mid">Every brand has a story. Most are still waiting for the right teller.</span>
          <button className="r" onClick={() => window.dispatchEvent(new Event("replay-cover"))}>Close the book <Arrow dir="up" size={13} /></button>
        </div>
      </div>
      <p className="giant" aria-hidden="true">Simran Bohara</p>
    </footer>
  );
}
