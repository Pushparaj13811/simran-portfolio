import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile, siteUrl } from "@/content/site";
import "./globals.css";

// Self-hosted with next/font: preloaded, with metric-matched fallbacks (no layout shift on swap).
const sans = localFont({ src: "./fonts/hanken-grotesk.woff2", weight: "100 900", variable: "--font-sans", display: "swap", preload: true, fallback: ["system-ui", "Arial"] });
const serif = localFont({ src: "./fonts/bodoni-moda-italic.woff2", weight: "400 900", style: "italic", variable: "--font-serif", display: "swap", preload: true, fallback: ["Georgia", "serif"] });
const mono = localFont({ src: "./fonts/ibm-plex-mono.woff2", weight: "400", variable: "--font-mono", display: "swap", preload: false, fallback: ["ui-monospace", "Menlo", "monospace"] });

const title = "Simran Bohara | Marketing & UGC Creator in Kathmandu";
const description = "Simran Bohara is a sales and marketing specialist, content and UGC creator in Kathmandu, Nepal. Storytelling, social media and campaigns.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: ["Simran Bohara", "UGC creator Nepal", "content creator Kathmandu", "social media manager Kathmandu", "digital marketing Nepal", "brand storytelling", "marketing portfolio"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1 } },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: "Simran Bohara | Stories with a job to do",
    description,
    locale: "en_US",
    firstName: "Simran",
    lastName: "Bohara",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Simran Bohara. Marketing, content and UGC from Kathmandu." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simran Bohara | Stories with a job to do",
    description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#0e0d0c", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      url: siteUrl,
      image: `${siteUrl}/og.jpg`,
      email: `mailto:${profile.email}`,
      jobTitle: "Sales & Marketing Specialist",
      description,
      worksFor: { "@type": "Organization", name: "Inflancer Technology" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Nepal Engineering College" },
      address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
      knowsAbout: ["Digital marketing", "Content creation", "UGC content", "Social media management", "Brand storytelling", "Campaign strategy", "Sales"],
      sameAs: [profile.linkedin, ...profile.socials.map((s) => s.href)],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: profile.name,
      description,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: title,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript><style>{`.cover{display:none}.rise,.turn,.mask>span{transform:none!important;opacity:1!important}.words span{opacity:1}`}</style></noscript>
        <a href="#about" className="skip">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
