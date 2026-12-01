import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, profile, siteUrl } from "@/content/site";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import { Figure } from "@/components/Media";
import Arrow from "@/components/Arrow";

export const dynamicParams = false;
export function generateStaticParams() { return cases.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) return {};
  const title = `${c.brand}: ${c.title} | Simran Bohara`;
  return {
    title, description: c.summary,
    alternates: { canonical: `/work/${c.slug}/` },
    openGraph: { type: "article", url: `/work/${c.slug}/`, title, description: c.summary, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${c.brand} case study by Simran Bohara` }] },
    twitter: { card: "summary_large_image", title, description: c.summary, images: ["/og.jpg"] },
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = cases.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = cases[i], next = cases[(i + 1) % cases.length];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", name: `${c.brand}: ${c.title}`, description: c.summary, url: `${siteUrl}/work/${c.slug}/`, image: `${siteUrl}${c.media.src}`, dateCreated: c.year, creator: { "@id": `${siteUrl}/#person` }, about: { "@type": "Organization", name: c.brand } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: profile.name, item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Case studies", item: `${siteUrl}/#cases` },
        { "@type": "ListItem", position: 3, name: c.brand, item: `${siteUrl}/work/${c.slug}/` },
      ] },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Nav />
      <main>
        <header className="cs-hero" style={{ background: c.color }}>
          <div className="wrap grid">
            <nav className="cs-back mono" aria-label="Breadcrumb"><Link href="/#cases">← All case studies</Link><span>Case study {String(i + 1).padStart(2, "0")} / {String(cases.length).padStart(2, "0")}</span></nav>
            <p className="mono" style={{ gridColumn: "1 / -1", opacity: 0.7, marginBottom: 18 }}>{c.brand}</p>
            <h1 className="d1 cs-title">{c.title}</h1>
            <p className="lead cs-sum">{c.summary}</p>
            <dl className="cs-meta mono lc">
              <div><dt style={{ opacity: 0.6 }}>Client</dt><dd>{c.brand}</dd></div>
              <div><dt style={{ opacity: 0.6 }}>Year</dt><dd>{c.year}</dd></div>
              <div><dt style={{ opacity: 0.6 }}>Role</dt><dd>{c.role}</dd></div>
              <div><dt style={{ opacity: 0.6 }}>Type</dt><dd>{c.type}</dd></div>
            </dl>
            
          </div>
        </header>

        <section className="sec paper cs-body">
          <div className="wrap">
            {[["The brief", c.brief], ["The approach", c.approach], ["What was made", c.execution], ["Outcome", c.outcome]].map(([k, v]) => (
              <div className="row" key={k}><span className="k mono muted">{k}</span><p>{v}</p></div>
            ))}
            <div className="row"><span className="k mono muted">Deliverables</span><p>{c.deliverables.join(", ")}.</p></div>
          </div>
        </section>

        <section className="sec night" aria-label="The work">
          <div className="wrap">
            <p className="label mono"><span>(Work)</span><span>{c.work.length} {c.work.length === 1 ? "piece" : "pieces"}</span><a className="f" href={c.link.href} target="_blank" rel="noopener noreferrer">{c.link.label} ↗</a></p>
            <div className="cs-grid">{c.work.map((m, k) => <Figure key={m.title} m={m} n={String(k + 1).padStart(2, "0")} sizes="(max-width: 860px) 46vw, 24vw" />)}</div>
          </div>
        </section>

        <section className="sec paper-2">
          <div className="wrap cs-next">
            <p className="label mono" style={{ gridColumn: "1 / -1" }}><span>(Next)</span><span>Case study</span></p>
            <Link className="big" href={`/work/${next.slug}/`}><span className="mono muted">{next.brand}</span><p className="d2" style={{ marginTop: 14 }}>{next.title} →</p></Link>
            <div style={{ gridColumn: "10 / 13", justifySelf: "end" }}><Link className="tlink" href="/#work">See all reels <Arrow /></Link></div>
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}
