/**
 * All site content lives here. Edit this file to update the website.
 *
 * MEDIA: files live in /public/media. Photos and reel covers come from
 * Simran's Instagram (@_si_m_r_a_n_). `href` opens the original post.
 * For a playable clip, add an .mp4 and use kind: "video" with `poster`.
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
  href?: string; // opens the original post
};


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
  socials: [{ label: "Instagram", href: "https://www.instagram.com/_si_m_r_a_n_/" }] as { label: string; href: string }[],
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
  { name: "Digital marketing", line: "Plans that tie every post to a goal.", gets: "Channel plan, goals, monthly review", tone: ["#c9a58c", "#5b3626"] as [string, string], img: "/media/reel-inflancer-growth.jpg" },
  { name: "Content creation", line: "Ideas, scripts, shoots, edits and captions.", gets: "Concepts, shoot days, edited assets", tone: ["#a9b29c", "#4b5645"] as [string, string], img: "/media/reel-dont-look.jpg" },
  { name: "UGC content", line: "Real-feeling video for product pages and ads.", gets: "Hooks, demos, reviews, raw and edited cuts", tone: ["#d8c19a", "#8a6a3c"] as [string, string], img: "/media/reel-cotton-hemp.jpg" },
  { name: "Social media management", line: "Calendars, community and steady consistency.", gets: "Calendar, posting, replies, reporting", tone: ["#9aa4b0", "#39414c"] as [string, string], img: "/media/reel-tabela-dashain.jpg" },
  { name: "Brand storytelling", line: "The one idea your audience retells.", gets: "Story platform, voice, key messages", tone: ["#b98a86", "#4a1a1f"] as [string, string], img: "/media/reel-meet-on-chai.jpg" },
  { name: "Campaign strategy", line: "From brief, to launch, to what we learned.", gets: "Brief, concept, rollout, wrap report", tone: ["#c4b6a3", "#5c5245"] as [string, string], img: "/media/reel-inflancer-dashain.jpg" },
  { name: "Sales & business development", line: "Conversations that turn interest into deals.", gets: "Pitch material, outreach, follow-up", tone: ["#a39a8f", "#2f2b27"] as [string, string], img: "/media/reel-inflancer-hired.jpg" },
];

const ig = (id: string) => `https://www.instagram.com/reel/${id}/`;
const img = (file: string, title: string, meta: string, ratio: string, alt: string, href?: string): Media =>
  ({ kind: "image", title, meta, ratio, src: `/media/${file}.jpg`, alt, href, tone: ["#3a322c", "#141210"] });

export const heroClip: Media = img("portrait-1", "Simran Bohara", "Kathmandu", "4 / 5", "Simran Bohara smiling at a café table");

/** Reels from Simran's Instagram. Covers are stills; each opens the live reel. */
export const reels: Media[] = [
  img("reel-inflancer-hired", "You hired us. Now what?", "Inflancer Technology", "9 / 16", "Simran presenting an Inflancer Technology reel", ig("DcJCgxrTVe-")),
  img("reel-tabela-retreat", "Resilience retreat", "Tabela Nepal", "9 / 16", "Simran with horses at Tabela Nepal", ig("Dc4_GMOIhm4")),
  img("reel-meet-on-chai", "Meet on Chai", "Brand film", "9 / 16", "Team around a table for the Meet on Chai brand reel", ig("DeBbKvXDOre")),
  img("reel-cotton-hemp", "Where ideas get built", "Inflancer x Cotton Hemp Creation", "9 / 16", "Simran outside the Cotton Hemp Creation store", ig("Dc5MWGAz8_w")),
  img("reel-inflancer-growth", "Is your tech keeping up?", "Inflancer Technology", "9 / 16", "Simran on a studio sofa for an Inflancer reel", ig("DcRA3URzP1-")),
  img("reel-dont-look", "Don’t look at the caption", "Trend format", "9 / 16", "Simran and a colleague holding handwritten signs", ig("DcBShC6CkCn")),
  img("reel-tabela-dashain", "Dashain photoshoots", "Tabela Nepal", "9 / 16", "Horse photoshoot promo for Tabela Nepal", ig("DeY2rHtRywx")),
  img("reel-inflancer-duns", "What is a DUNS number?", "Inflancer Technology", "9 / 16", "Simran explaining DUNS numbers in an office", ig("Dcn6TZFTlip")),
  img("reel-dog-shoot", "My dog, my model", "Personal", "9 / 16", "Simran hugging her white dog", ig("De9N9dTI4_W")),
];

export const stills: Media[] = [
  img("portrait-2", "Above the clouds", "Personal", "4 / 5", "Simran sitting on a rock above a sea of clouds with Himalayan peaks"),
  img("portrait-4", "Reading corner", "Personal", "4 / 5", "Simran reading in a sunny café"),
  img("portrait-square", "Golden hour", "Personal", "4 / 5", "Simran on a hilltop under a blue sky"),
  img("portrait-3", "Phewa Lake", "Personal", "4 / 5", "Simran sitting on the edge of a blue boat on a lake"),
];

export const showreel: Media = img("reel-inflancer-dashain", "Dashain Tihar campaign", "Inflancer Technology", "16 / 9", "Simran in front of Swayambhu for a festive campaign");

export type Case = {
  slug: string; title: string; brand: string; year: string; type: string; role: string; color: string;
  summary: string; media: Media; brief: string; approach: string; execution: string; outcome: string;
  deliverables: string[]; work: Media[]; link: { label: string; href: string };
};

/** Case studies. Written only from what is public on Instagram. Simran should confirm roles and add verified numbers. */
export const cases: Case[] = [
  {
    slug: "inflancer-technology",
    title: "Making software sound human",
    brand: "Inflancer Technology",
    year: "2026",
    type: "Brand content and social",
    role: "On-camera host, content and marketing",
    color: "#14213d",
    summary: "Turning a software company’s services into short, friendly reels that Nepali business owners actually watch.",
    media: img("reel-inflancer-growth", "Is your tech keeping up?", "Inflancer Technology", "21 / 9", "Simran on a studio sofa for an Inflancer reel"),
    brief: "Software, SaaS and automation are hard to sell on a feed. Inflancer needed its services to feel approachable to small and growing businesses in Nepal and abroad.",
    approach: "Lead with the customer’s problem, not the tech. Each reel opens on one relatable question, in the mix of Nepali and English people really speak.",
    execution: "A recurring presenter-led series: explainers (DUNS numbers), a process reel (“You hired us. Now what?”), a client story at Cotton Hemp Creation and a Dashain Tihar festive campaign.",
    outcome: "A consistent, recognisable face and tone for the brand across the feed. Verified reach and lead numbers to be added.",
    deliverables: ["Presenter-led reels", "Explainer scripts", "Festive campaign", "Client story", "Trend formats"],
    work: [
      img("reel-inflancer-hired", "You hired us. Now what?", "Process reel", "9 / 16", "Simran presenting an Inflancer reel", ig("DcJCgxrTVe-")),
      img("reel-inflancer-duns", "What is a DUNS number?", "Explainer", "9 / 16", "Simran explaining DUNS numbers", ig("Dcn6TZFTlip")),
      img("reel-cotton-hemp", "Where ideas get built", "Client story", "9 / 16", "Simran outside Cotton Hemp Creation", ig("Dc5MWGAz8_w")),
      img("reel-inflancer-dashain", "Dashain Tihar", "Festive campaign", "9 / 16", "Simran at Swayambhu for a festive reel", ig("DddV2pjzaMV")),
    ],
    link: { label: "Inflancer on Instagram", href: "https://www.instagram.com/inflancer_technology/" },
  },
  {
    slug: "tabela-nepal",
    title: "Telling a stable’s story",
    brand: "Tabela Nepal Horsemanship Center",
    year: "2025",
    type: "Social media and community",
    role: "Content, social media and admin",
    color: "#2e3a24",
    summary: "Reels for a Kathmandu horsemanship centre: retreats, festival photoshoots and rebuilding a community after a lost account.",
    media: img("reel-tabela-retreat", "Resilience retreat", "Tabela Nepal", "21 / 9", "Simran with horses at Tabela Nepal"),
    brief: "Tabela offers riding, photoshoots and a women’s resilience retreat. Each needs a different tone, and the original Instagram account had been hacked and deleted.",
    approach: "Speak to one audience per reel: warm and direct for the women’s retreat, festive and social for Dashain bookings, honest for the account rebuild.",
    execution: "On-camera reels at the stable, a free-slot giveaway for the women-only retreat, a Dashain photoshoot and gathering promo, and a rebuild post asking the community to follow again.",
    outcome: "Clear, bookable offers on a restarted feed. Verified follower and booking numbers to be added.",
    deliverables: ["On-camera reels", "Giveaway campaign", "Festive promo", "Account relaunch"],
    work: [
      img("reel-tabela-retreat", "Resilience retreat", "Giveaway", "9 / 16", "Simran with horses at Tabela Nepal", ig("Dc4_GMOIhm4")),
      img("reel-tabela-dashain", "Dashain photoshoots", "Festive promo", "9 / 16", "Horse photoshoot promo", ig("DeY2rHtRywx")),
    ],
    link: { label: "Tabela Nepal on Instagram", href: "https://www.instagram.com/tabelanepal/" },
  },
  {
    slug: "meet-on-chai",
    title: "AI, over a cup of chai",
    brand: "Meet on Chai",
    year: "2026",
    type: "Brand film",
    role: "Talent and content",
    color: "#4a1a1f",
    summary: "A brand-intro reel for an AI automation company, built on one simple idea: the future of business can start with a conversation.",
    media: img("reel-meet-on-chai", "Meet on Chai", "Brand film", "21 / 9", "Team around a café table for the Meet on Chai reel"),
    brief: "Introduce an AI-powered company to Nepali businesses without making AI sound complicated or cold.",
    approach: "Use the brand name as the story. A real table, real people and a cup of chai stand in for the friendly first conversation the company wants to have.",
    execution: "A warm, café-set brand film with a short, plain-language caption about automation, better workflows and practical technology.",
    outcome: "A brand introduction that matches the company’s name and tone. Verified results to be added.",
    deliverables: ["Brand film", "Caption copy"],
    work: [img("reel-meet-on-chai", "Meet on Chai", "Brand film", "9 / 16", "Team around a café table", ig("DeBbKvXDOre"))],
    link: { label: "Meet on Chai on Instagram", href: "https://www.instagram.com/meetonchai/" },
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
