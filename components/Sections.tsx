import { approach, cases, experience, intro, lenses, profile } from "@/content/site";
import Chapter from "./Chapter";
import Reveal from "./Reveal";
import Media from "./Media";
import ScrollWords from "./ScrollWords";
import Arrow from "./Arrow";

export function About() {
  return (
    <section id="introduction" data-chapter="introduction" className="band paper">
      <div className="wrap">
        <Chapter n="i" label="Introduction" />
        <div className="about-grid">
          <Reveal className="about-portrait">
            <Media m={{ kind: "image", title: "Editorial portrait", meta: "4:5", ratio: "4 / 5", src: "", tone: ["#b49a84", "#3d2f27"] }} />
            <p className="soft-l">Swap in an editorial portrait of Simran.</p>
          </Reveal>
          <div>
            <ScrollWords text={intro} />
            <p className="sign">— {profile.firstName}</p>
            <Reveal as="dl" variant="lift" className="facts">
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Currently</dt><dd>Sales &amp; Marketing, Inflancer Technology</dd></div>
              <div><dt>Trained as</dt><dd>Computer engineer</dd></div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section id="story" data-chapter="story" className="band paper-2">
      <div className="wrap">
        <Chapter n="ii" label="My story" />
        <div className="story-head">
          <Reveal as="h2" className="h-l">From code to copy, <em>by way of the front desk.</em></Reveal>
          <Reveal as="p" variant="lift" className="lede soft-l" delay={0.1}>An engineering degree taught me systems. An admin desk taught me how a business really runs. Sales and marketing is where both finally get to tell a story.</Reveal>
        </div>
        <ol className="tl">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.role} delay={i * 0.08}>
              <time>{e.when}</time>
              <div><h3>{e.role}</h3><p className="org">{e.org}</p></div>
              <p className="line">{e.line}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Lenses() {
  return (
    <section className="band night" data-chapter="story" aria-label="How the pieces fit">
      <div className="wrap">
        <p className="chapter"><span className="dot" aria-hidden="true" /><span><span className="n">An interlude</span>&nbsp;&nbsp;How the pieces fit</span><span className="rule" aria-hidden="true" /></p>
        <div className="lenses">
          {lenses.map((l, i) => (
            <Reveal key={l.who} className="lens" delay={i * 0.1}><b>{l.who}</b><span>{l.asks}</span></Reveal>
          ))}
        </div>
        <div className="coda">
          <Reveal as="p" variant="lift">Most marketing answers one of these questions. I try to answer all three — before the first frame is shot.</Reveal>
          <a className="pill ghost-d" href="#services">What I do <Arrow /></a>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" data-chapter="work" aria-label="Selected work">
      <div className="band night" style={{ paddingBottom: "clamp(40px,5vw,72px)" }}>
        <div className="wrap">
          <Chapter n="v" label="Selected work" />
          <Reveal as="h2" className="h-l">Case studies, <em>told properly.</em></Reveal>
          <p className="lede soft-d" style={{ marginTop: 24 }}>Each project gets a brief, an approach, the execution and the outcome — with numbers only where they’re verified.</p>
        </div>
      </div>
      {cases.map((c, i) => (
        <article key={c.title} className="case" style={{ background: c.color }}>
          <div className="wrap">
            <div className={`case-grid ${i % 2 ? "flip" : ""}`}>
              <div>
                <p className="case-type"><i aria-hidden="true" />{c.type}</p>
                <Reveal as="h3">{c.title}</Reveal>
                <p className="meta">{c.brand} · {c.year}</p>
                <dl>
                  <div><dt>Brief</dt><dd>{c.brief}</dd></div>
                  <div><dt>Approach</dt><dd>{c.approach}</dd></div>
                  <div><dt>Execution</dt><dd>{c.execution}</dd></div>
                  <div><dt>Outcome</dt><dd>{c.outcome}</dd></div>
                </dl>
                <p className="ph-note">Placeholder template — real case studies drop in via content/site.ts.</p>
              </div>
              <Reveal className="case-media" delay={0.1}><Media m={c.media} className="fold" /></Reveal>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" data-chapter="approach" className="band paper">
      <div className="wrap">
        <Chapter n="vi" label="My approach" />
        <div className="ap-grid">
          <div className="ap-sticky">
            <Reveal as="h2" className="h-l">How an idea <em>earns its place.</em></Reveal>
            <p className="lede soft-l" style={{ marginTop: 24 }}>Four steps I take with every brand, whether it’s one reel or a whole quarter of content.</p>
          </div>
          <ol className="steps">
            {approach.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 0.05}>
                <i>{["one", "two", "three", "four"][i]}</i>
                <div><h3>{s.name}</h3><p>{s.line}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
