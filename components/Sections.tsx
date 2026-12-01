import { approach, cases, experience, intro, principles, profile } from "@/content/site";
import Label from "./Label";
import Reveal, { Lines } from "./Reveal";
import Media from "./Media";
import Words from "./Words";

export function About() {
  return (
    <section id="about" className="sec paper about">
      <div className="wrap grid">
        <Label id="about" />
        <h2 className="sr">About Simran Bohara</h2>
        <div className="stmt"><Words text={intro} /></div>
        <p className="side mono muted">Simran Bohara<br />{profile.location}</p>
        <Reveal as="dl" className="facts">
          <div><dt className="mono muted">Currently</dt><dd>Sales &amp; Marketing Specialist, Inflancer Technology</dd></div>
          <div><dt className="mono muted">Trained as</dt><dd>Computer engineer, Nepal Engineering College</dd></div>
          <div><dt className="mono muted">Open to</dt><dd>UGC, brand collaborations &amp; marketing roles</dd></div>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="sec paper" style={{ paddingTop: 0 }}>
      <div className="wrap grid">
        <Label id="experience" />
        <Lines className="d2 xp-head" lines={["Engineer by training.", "Marketer by choice."]} />
        <ol className="xp">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.role} delay={i * 0.06}>
              <span className="y mono">{e.when}</span>
              <div className="r"><h3>{e.role}</h3></div>
              <span className="o body muted">{e.org}</span>
              <div className="l"><p>{e.line}</p></div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Thinking() {
  return (
    <section id="thinking" className="sec night">
      <div className="wrap grid">
        <Label id="thinking" />
        <Lines className="d2 pr-head" lines={["Three questions", "before every brief."]} />
        <div className="pr">
          {principles.map((p, i) => (
            <Reveal as="article" key={p.w} delay={i * 0.08}>
              <span className="mono muted">({String(i + 1).padStart(2, "0")})</span>
              <p className="w">{p.w}</p>
              <p className="q muted">{p.q}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="pr-coda"><p className="lead">Most marketing answers one of these questions. Good marketing answers all three, before the first frame is shot.</p></Reveal>
      </div>
    </section>
  );
}

export function Cases() {
  return (
    <section id="cases" aria-label="Case studies">
      {cases.map((c, i) => (
        <article key={c.title} className="case" style={{ background: c.color }}>
          <div className="wrap grid">
            {i === 0 ? <Label id="cases">Case studies</Label> : <p className="label mono"><span>(06.{i + 1})</span><span>Case study</span><span className="f" aria-hidden="true" data-f="vi / viii" /></p>}
            <div className="case-t">
              <p className="mono" style={{ opacity: 0.7, marginBottom: 18 }}>({String(i + 1).padStart(2, "0")}) {c.type}</p>
              <Lines as="h3" lines={[c.title]} />
            </div>
            <dl className="case-meta mono lc">
              <div><dt style={{ opacity: 0.6 }}>Client</dt><dd>{c.brand}</dd></div>
              <div><dt style={{ opacity: 0.6 }}>Year</dt><dd>{c.year}</dd></div>
            </dl>
            <Reveal variant="turn" className="case-media"><Media m={c.media} /></Reveal>
            <div className="case-body">
              {[["Brief", c.brief], ["Approach", c.approach], ["Execution", c.execution], ["Outcome", c.outcome]].map(([k, v]) => (
                <div key={k}><span className="mono" style={{ opacity: 0.6 }}>{k}</span><p>{v}</p></div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" className="sec paper">
      <div className="wrap grid">
        <Label id="approach" />
        <div className="ap-head">
          <Lines className="d2" lines={["How I work."]} />
          <p className="body muted" style={{ marginTop: 24, maxWidth: "24em" }}>Four steps with every brand, whether it’s one reel or a quarter of content.</p>
        </div>
        <ol className="ap">
          {approach.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.05}>
              <span className="mono muted">({String(i + 1).padStart(2, "0")})</span>
              <div><h3>{s.name}</h3><p className="muted">{s.line}</p></div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
