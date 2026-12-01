/**
 * All site content lives here. Edit this file to update the website.
 *
 * MEDIA: items marked `sample: true` are free-licence stock (Pexels videos,
 * Unsplash photos) used until Simran's own work is ready. To replace one,
 * put the file in /public/media and set `src: "/media/your-file.mp4"`
 * (and `poster` for videos), then delete `sample: true`.
 * Search this file for "sample: true" to find everything still to swap.
 *
 * RULE: only add results, clients and numbers that are real and verifiable.
 */

export type Media = {
  kind: "video" | "image";
  title: string;
  meta: string; // e.g. "9:16 · 30s"
  ratio: string; // CSS aspect-ratio, e.g. "9 / 16"
  src?: string;
  poster?: string;
  alt?: string;
  tone: [string, string]; // fallback colour while loading
  sample?: boolean;
};

/* helpers for the stock sources */
const ux = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ""}`;
const pv = (path: string) => `https://videos.pexels.com/video-files/${path}`;
const pp = (id: number, file = `pexels-photo-${id}.jpeg`) =>
  `https://images.pexels.com/videos/${id}/${file}?auto=compress&cs=tinysrgb&w=900`;

/** Public URL of the site. Set NEXT_PUBLIC_SITE_URL in Cloudflare when you add a custom domain. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://simran-portfolio.pushparajmehta002.workers.dev").replace(/\/$/, "");

export const profile = {
  name: "Simran Bohara",
  firstName: "Simran",
  tagline: "Stories with a job to do.",
  roles: ["Sales & marketing", "Content creation", "UGC", "Storytelling", "Social media"],
  location: "Kathmandu, Nepal",
  timezone: "Asia/Kathmandu",
  email: "simbohara9@gmail.com",
  linkedin: "https://www.linkedin.com/in/simran-bohara-902999298/",
  // Add real handles when ready, e.g. { label: "Instagram", href: "https://instagram.com/..." }
  socials: [] as { label: string; href: string }[],
  availability: "Open to UGC, brand work and marketing roles",
};

export const intro =
  "I’m Simran Bohara, a sales and marketing specialist and content creator in Kathmandu. I write, film and post for brands, but I start where the sale starts: with the person on the other side of the screen, and what would make them stop, trust and act.";

export const experience = [
  {
    when: "2019 to 2024",
    role: "Bachelor of Engineering, Computer Engineering",
    org: "Nepal Engineering College",
    line: "Where I learned to think in systems and to trust data over hunches.",
  },
  {
    when: "Dec 2024 to Oct 2025",
    role: "Administrative Assistant",
    org: "Tabela Nepal",
    line: "Where I saw how a business actually runs: people, process, follow-up.",
  },
  {
    when: "Jun 2026 to now",
    role: "Sales & Marketing Specialist",
    org: "Inflancer Technology",
    line: "Where it comes together: stories that sit right next to a sales target.",
  },
];

export const principles = [
  { w: "Engineer", q: "How does it work? The systems, the data and the mechanics behind attention." },
  { w: "Seller", q: "Why would anyone buy? The offer, the objection, the moment someone decides." },
  { w: "Storyteller", q: "Why would anyone care? The human angle that makes it worth retelling." },
];

export const services = [
  { name: "Digital marketing", line: "Plans that tie every post to a goal.", gets: "Channel plan, goals, monthly review", tone: ["#c9a58c", "#5b3626"] as [string, string], img: ux("photo-1601134991665-a020399422e3", 600, 750) },
  { name: "Content creation", line: "Ideas, scripts, shoots, edits and captions.", gets: "Concepts, shoot days, edited assets", tone: ["#a9b29c", "#4b5645"] as [string, string], img: ux("photo-1669255034447-92a04063c6b8", 600, 750) },
  { name: "UGC content", line: "Real-feeling video for product pages and ads.", gets: "Hooks, demos, reviews, raw and edited cuts", tone: ["#d8c19a", "#8a6a3c"] as [string, string], img: ux("photo-1620916297397-a4a5402a3c6c", 600, 750) },
  { name: "Social media management", line: "Calendars, community and steady consistency.", gets: "Calendar, posting, replies, reporting", tone: ["#9aa4b0", "#39414c"] as [string, string], img: ux("photo-1759215524500-8834e4935603", 600, 750) },
  { name: "Brand storytelling", line: "The one idea your audience retells.", gets: "Story platform, voice, key messages", tone: ["#b98a86", "#4a1a1f"] as [string, string], img: ux("photo-1613915617430-8ab0fd7c6baf", 600, 750) },
  { name: "Campaign strategy", line: "From brief, to launch, to what we learned.", gets: "Brief, concept, rollout, wrap report", tone: ["#c4b6a3", "#5c5245"] as [string, string], img: ux("photo-1647427854253-b92bb40c9330", 600, 750) },
  { name: "Sales & business development", line: "Conversations that turn interest into deals.", gets: "Pitch material, outreach, follow-up", tone: ["#a39a8f", "#2f2b27"] as [string, string], img: ux("photo-1534201569625-ed4662d8be97", 600, 750) },
];

export const heroClip: Media = {
  kind: "video", title: "Serum drop", meta: "Product film", ratio: "16 / 9", sample: true,
  src: pv("7019510/7019510-hd_1280_720_25fps.mp4"), poster: pp(7019510), tone: ["#cbb79c", "#6b5338"],
};

export const reels: Media[] = [
  { kind: "video", title: "Evening routine", meta: "9:16 · UGC", ratio: "9 / 16", sample: true, src: pv("6446140/6446140-hd_720_1280_25fps.mp4"), poster: pp(6446140), tone: ["#d9cfc4", "#6d625a"] },
  { kind: "video", title: "Slow pour", meta: "9:16 · Café", ratio: "9 / 16", sample: true, src: pv("27938665/12266526_720_1280_60fps.mp4"), poster: pp(27938665, "artisanal-coffee-barista-at-home-caffeine-fix-ceramic-mug-27938665.jpeg"), tone: ["#cfc8c0", "#3b2f28"] },
  { kind: "video", title: "Unboxing", meta: "9:16 · Product", ratio: "9 / 16", sample: true, src: pv("6568265/6568265-hd_720_1366_25fps.mp4"), poster: pp(6568265), tone: ["#b9a9a0", "#5a1d22"] },
  { kind: "video", title: "Street style", meta: "9:16 · Fashion", ratio: "9 / 16", sample: true, src: pv("34213083/14501192_720_1280_50fps.mp4"), poster: pp(34213083), tone: ["#a7a59a", "#3d3f3a"] },
  { kind: "video", title: "On set", meta: "9:16 · Behind the scenes", ratio: "9 / 16", sample: true, src: pv("34373825/14561741_720_1280_30fps.mp4"), poster: pp(34373825), tone: ["#c9c6c1", "#45423e"] },
  { kind: "video", title: "Sheet mask", meta: "9:16 · Skincare", ratio: "9 / 16", sample: true, src: pv("7550880/7550880-hd_720_1280_25fps.mp4"), poster: pp(7550880, "applying-beautiful-beauty-routine-bride-7550880.jpeg"), tone: ["#e1cfc2", "#8a6a58"] },
];

export const stills: Media[] = [
  { kind: "image", title: "Campaign key visual", meta: "4:5", ratio: "4 / 5", sample: true, src: ux("photo-1571513800374-df1bbe650e56", 1100, 1375), alt: "Woman in a mustard coat holding dried flowers", tone: ["#6b5a3c", "#2a2218"] },
  { kind: "image", title: "Product still", meta: "1:1", ratio: "1 / 1", sample: true, src: ux("photo-1781344116880-029945a42b75", 800, 800), alt: "Amber serum bottle on a stone plinth", tone: ["#e7e1d8", "#bdb3a5"] },
  { kind: "image", title: "Light study", meta: "1:1", ratio: "1 / 1", sample: true, src: ux("photo-1608571423902-eed4a5ad8108", 800, 800), alt: "Dropper bottle with palm-leaf shadows", tone: ["#d9cbb8", "#9b8466"] },
  { kind: "video", title: "Studio day", meta: "16:9", ratio: "16 / 9", sample: true, src: pv("31512164/13434210_1280_720_24fps.mp4"), poster: pp(31512164), tone: ["#3b3734", "#141210"] },
];

export const showreel: Media = {
  kind: "video", title: "Showreel", meta: "16:9", ratio: "16 / 9", sample: true,
  src: pv("3917524/3917524-hd_1366_720_50fps.mp4"), poster: pp(3917524, "backstage-blonde-fashion-model-3917524.jpeg"), tone: ["#2d2926", "#0e0d0c"],
};

export const cases = [
  {
    title: "Case study one",
    brand: "Brand name",
    year: "Year",
    type: "UGC campaign",
    color: "#4a1a1f",
    media: { kind: "image", title: "Set design", meta: "21:9", ratio: "21 / 9", sample: true, src: ux("photo-1647427854253-b92bb40c9330", 1800, 772), alt: "Pink studio set with lights", tone: ["#c46a8a", "#3a1216"] } as Media,
    brief: "What the brand needed, in one sentence.",
    approach: "The insight and the angle chosen.",
    execution: "Formats, platforms, timeline.",
    outcome: "Only verified results go here.",
  },
  {
    title: "Case study two",
    brand: "Brand name",
    year: "Year",
    type: "Social media management",
    color: "#233127",
    media: { kind: "video", title: "Café film", meta: "21:9", ratio: "21 / 9", sample: true, src: pv("6769796/6769796-hd_1280_720_24fps.mp4"), poster: pp(6769796), tone: ["#8a6a4e", "#1b1410"] } as Media,
    brief: "The problem worth solving.",
    approach: "How the story was shaped.",
    execution: "What was made and posted.",
    outcome: "Verified numbers, or what was learned.",
  },
];

export const approach = [
  { name: "Listen first.", line: "The product, the customer, the competitors, and what’s already been tried." },
  { name: "Find the tension.", line: "The gap between what people believe and what’s true. That’s where the story lives." },
  { name: "Make it native.", line: "Written for the platform, the thumb and the first second, not for a slide." },
  { name: "Measure, then retell.", line: "Read the numbers honestly, keep what worked, and tell it better next time." },
];

export const chapters = [
  { id: "about", n: "01", label: "About" },
  { id: "experience", n: "02", label: "Experience" },
  { id: "thinking", n: "03", label: "Thinking" },
  { id: "services", n: "04", label: "Services" },
  { id: "work", n: "05", label: "Work" },
  { id: "cases", n: "06", label: "Case studies" },
  { id: "approach", n: "07", label: "Approach" },
  { id: "contact", n: "08", label: "Contact" },
];
