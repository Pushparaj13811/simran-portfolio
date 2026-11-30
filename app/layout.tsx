import type { Metadata, Viewport } from "next";
import "@fontsource-variable/instrument-sans";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simran Bohara — Marketing, content & UGC, Kathmandu",
  description: "Simran Bohara is a sales & marketing specialist, content creator and UGC creator in Kathmandu, Nepal. Stories with a job to do.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Simran Bohara — Stories with a job to do",
    description: "Marketing, content creation, UGC and social media — from Kathmandu.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0e0d0c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript><style>{`.cover-intro{display:none}.turn,.lift,.hero-title .ln>span{transform:none!important;opacity:1!important}.words span{opacity:1}`}</style></noscript>
        <a href="#introduction" className="sr">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
