/**
 * All site content lives here. Edit this file to update the website.
 *
 * MEDIA: every item has an optional `src`. Leave it empty ("") and the site
 * shows an art-directed placeholder clearly labelled "Placeholder".
 * Put real files in /public/media and set e.g. src: "/media/reel-01.mp4".
 * For videos, also set `poster` (a .jpg frame) so nothing loads until needed.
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
  tone: [string, string]; // placeholder gradient
};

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
  availability: "Open to UGC, brand work & marketing roles",
};

export const intro =
  "I’m Simran Bohara — a sales and marketing specialist and content creator in Kathmandu. I write, film and post for brands, but I start where the sale starts: with the person on the other side of the screen, and what would make them stop, trust, and act.";

export const experience = [
  {
    when: "2019 — 2024",
    role: "Bachelor of Engineering, Computer Engineering",
    org: "Nepal Engineering College",
    line: "Where I learned to think in systems — and to trust data over hunches.",
  },
  {
    when: "Dec 2024 — Oct 2025",
    role: "Administrative Assistant",
    org: "Tabela Nepal",
    line: "Where I saw how a business actually runs: people, process, follow-up.",
  },
  {
    when: "Jun 2026 — Now",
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
  { name: "Digital marketing", line: "Plans that tie every post to a goal.", gets: "Channel plan, goals, monthly review", tone: ["#c9a58c", "#5b3626"] as [string, string] },
  { name: "Content creation", line: "Ideas, scripts, shoots, edits and captions.", gets: "Concepts, shoot days, edited assets", tone: ["#a9b29c", "#4b5645"] as [string, string] },
  { name: "UGC content", line: "Real-feeling video for product pages and ads.", gets: "Hooks, demos, reviews, raw + edited cuts", tone: ["#d8c19a", "#8a6a3c"] as [string, string] },
  { name: "Social media management", line: "Calendars, community and steady consistency.", gets: "Calendar, posting, replies, reporting", tone: ["#9aa4b0", "#39414c"] as [string, string] },
  { name: "Brand storytelling", line: "The one idea your audience retells.", gets: "Story platform, voice, key messages", tone: ["#b98a86", "#4a1a1f"] as [string, string] },
  { name: "Campaign strategy", line: "From brief, to launch, to what we learned.", gets: "Brief, concept, rollout, wrap report", tone: ["#c4b6a3", "#5c5245"] as [string, string] },
  { name: "Sales & business development", line: "Conversations that turn interest into deals.", gets: "Pitch material, outreach, follow-up", tone: ["#a39a8f", "#2f2b27"] as [string, string] },
];

export const reels: Media[] = [
  { kind: "video", title: "Product UGC", meta: "9:16 · 30s", ratio: "9 / 16", src: "", tone: ["#a7b09b", "#454e3f"] },
  { kind: "video", title: "Day in the life", meta: "9:16 · 45s", ratio: "9 / 16", src: "", tone: ["#c9a284", "#5e3a2a"] },
  { kind: "video", title: "Unboxing", meta: "9:16 · 20s", ratio: "9 / 16", src: "", tone: ["#8f98a3", "#2f353d"] },
  { kind: "video", title: "Hook test", meta: "9:16 · 15s", ratio: "9 / 16", src: "", tone: ["#d2b98f", "#7a5a2e"] },
  { kind: "video", title: "Review", meta: "9:16 · 35s", ratio: "9 / 16", src: "", tone: ["#b78f86", "#4a1a1f"] },
];

export const stills: Media[] = [
  { kind: "image", title: "Campaign key visual", meta: "4:5", ratio: "4 / 5", src: "", tone: ["#b78f86", "#4a1a1f"] },
  { kind: "image", title: "Product still", meta: "1:1", ratio: "1 / 1", src: "", tone: ["#d6c8ae", "#8c7759"] },
  { kind: "image", title: "Social carousel", meta: "1:1", ratio: "1 / 1", src: "", tone: ["#9fae9e", "#43514a"] },
  { kind: "video", title: "Behind the scenes", meta: "16:9", ratio: "16 / 9", src: "", tone: ["#8a8178", "#272320"] },
];

export const showreel: Media = {
  kind: "video", title: "Showreel", meta: "16:9", ratio: "16 / 9", src: "", poster: "", tone: ["#c46a3c", "#4a1a1f"],
};

export const cases = [
  {
    title: "Case study one",
    brand: "Brand name",
    year: "Year",
    type: "UGC campaign",
    color: "#4a1a1f",
    media: { kind: "image", title: "Hero frame", meta: "16:9", ratio: "16 / 9", src: "", tone: ["#c46a3c", "#3a1216"] } as Media,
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
    media: { kind: "image", title: "Content grid", meta: "16:9", ratio: "16 / 9", src: "", tone: ["#8fa38e", "#1b261e"] } as Media,
    brief: "The problem worth solving.",
    approach: "How the story was shaped.",
    execution: "What was made and posted.",
    outcome: "Verified numbers, or what was learned.",
  },
];

export const approach = [
  { name: "Listen first.", line: "The product, the customer, the competitors, and what’s already been tried." },
  { name: "Find the tension.", line: "The gap between what people believe and what’s true — that’s where the story lives." },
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
