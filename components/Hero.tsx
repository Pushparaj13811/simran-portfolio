import { heroClip, profile } from "@/content/site";
import Media from "./Media";
import FitText from "./FitText";
import Arrow from "./Arrow";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-label="Simran Bohara">
      <div className="wrap">
        <div className="grid hero-top">
          <div className="c1">
            <p className="mono muted">(Disciplines)</p>
            <ul className="disc">{profile.roles.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <p className="c2 lead">Sales and marketing specialist and content creator in Kathmandu. I make content that knows what it’s for, and the strategy that makes it pay off.</p>
          <div className="c3">
            <p className="mono muted">(Availability)</p>
            <p className="body" style={{ marginTop: -10 }}>{profile.availability}.</p>
            <a className="btn" href="#contact">Start a project <i><Arrow /></i></a>
          </div>
        </div>
        <div className="grid hero-mid">
          <h1 className="hero-tag it">
            <span className="mask"><span>Stories with</span></span>
            <span className="mask"><span style={{ ["--d" as string]: "0.08s" }}>a job to do.</span></span>
          </h1>
          <figure className="hero-fig fig" style={{ margin: 0 }}><Media m={heroClip} eager /></figure>
        </div>
        <FitText as="p" text="Simran Bohara" />
        <div className="grid hero-meta mono">
          <span>Kathmandu, 27.71°N 85.32°E</span>
          <span>Inflancer Technology</span>
          <span>Scroll ↓</span>
          <span>Portfolio © 2026</span>
        </div>
      </div>
    </section>
  );
}
