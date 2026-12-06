import type { IconName } from "./components/Icon";

/* ============ EDIT THIS FILE TO CUSTOMISE THE WHOLE SITE ============ */

export const BRAND = {
  name: "HTechify",
  email: "htechifyteam@gmail.com",
  whatsapp: "923346467325", // country code + number, no "+" or spaces
  linkedin: "https://www.linkedin.com/company/htech",
  instagram: "https://www.instagram.com/htechify/",
  facebook: "https://www.facebook.com/profile.php?id=61596780827916",
};

export const LOCATION = {
  name: "HTechify Office",
  addressText: "Gulistan Colony, Wah Cantt, Pakistan",
  // Google Maps > press and hold on the spot > the numbers at the top are lat, lng.
  lat: 33.740535,
  lng: 72.796513,
  approximate: true,
  hours: "Mon-Sun, 7:00 AM-11:00 PM (PKT)",
};

export const COPY = {
  navigation: ["Services", "Process", "Projects", "Reviews", "Why us", "FAQ", "Contact"],
  hero: {
    badge: "Open for new projects worldwide",
    title: "We design, build & automate digital products.",
    description:
      "HTechify partners with ambitious teams to create websites, apps and dependable digital systems—from first idea to launch and beyond.",
    primaryAction: "Start a project",
    secondaryAction: "See our work",
    dashboardLabel: "PROJECT OVERVIEW",
    dashboardTitle: "Your next big idea",
    buildStatusLabel: "Build status",
    dashboardStatus: "All systems go",
    progressLabel: "Progress",
    dashboardNote: "From idea to impact",
    dashboardNoteText: "Built with care, delivered with clarity",
  },
  serviceStrip: ["Web", "Apps", "DevOps", "Automation", "Marketing", "AI"],
  sections: {
    services: { eyebrow: "What we do", title: "Everything you need to build, launch and grow.", subtitle: "One capable team for the whole journey, from the first sketch to the next stage of growth." },
    process: { eyebrow: "How we work", title: "A clear path from idea to launch.", subtitle: "Four practical steps keep your project focused and moving forward." },
    projects: { eyebrow: "Selected work", title: "Thoughtful work, built to make a difference.", subtitle: "A selection of digital products and systems delivered with care." },
    reviews: { eyebrow: "Client reviews", title: "Good work starts with good partnerships.", subtitle: "What our clients say about working with us." },
    why: { eyebrow: "Why HTechify", title: "Small team. Thoughtful work. Reliable delivery.", subtitle: "A focused partnership that makes complex technology feel straightforward." },
    faq: { eyebrow: "FAQ", title: "Questions, answered.", subtitle: "A few helpful details before we get started." },
    contact: { eyebrow: "Contact", title: "Let's build something remarkable.", subtitle: "Tell us about your project. We reply within 24 hours, usually much sooner." },
  },
  projects: {
    filterLabel: "Filter projects by category",
    all: "All",
    sampleBadge: "Sample",
    empty: "No projects in this category yet.",
    live: "Live site ↗",
    watchVideo: "▶ Watch video",
  },
  reviews: { placeholderBadge: "Placeholder", basedOn: "Based on", reviews: "reviews" },
  contact: {
    services: ["Web Development", "App Development", "DevOps & Deployment", "Workflow Automation", "Digital Marketing", "UI/UX & Branding", "AI & Data", "Something else"],
    name: "Name",
    email: "Email",
    service: "Service",
    budget: "Budget (optional)",
    projectDetails: "Project details",
    submit: "Send Message",
    submitting: "Sending...",
    success: "Thanks, your message has been sent. We will be in touch soon.",
    failure: "We could not send your message right now. Please try again or contact us on WhatsApp.",
    whatsapp: "Send on WhatsApp",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@company.com",
    budgetPlaceholder: "e.g. $500 – $2,000",
    messagePlaceholder: "What are we building?",
    channels: [
      { icon: "chat" as IconName, label: "WhatsApp", hint: "Fastest reply", href: `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent("Hi! I'd like to discuss a project.")}` },
      { icon: "mail" as IconName, label: "Email", hint: BRAND.email },
      { icon: "linkedin" as IconName, label: "LinkedIn", hint: "Follow & connect", href: BRAND.linkedin },
      { icon: "instagram" as IconName, label: "Instagram", hint: "Behind the scenes", href: BRAND.instagram },
      { icon: "facebook" as IconName, label: "Facebook", hint: "Updates & news", href: BRAND.facebook },
    ],
  },
  footer: { services: "Services", contact: "Contact", backToTop: "Back to top", rights: "All rights reserved." },
};

export type Dir = "left" | "right" | "up" | "down" | "zoom";

export interface Service {
  icon: IconName;
  title: string;
  text: string;
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    icon: "web",
    title: "Web Development",
    text: "Blazing-fast websites, SaaS dashboards and e-commerce stores built with modern frameworks and obsessive attention to detail.",
    tags: ["React", "Next.js", "TypeScript", "Node"],
  },
  {
    icon: "app",
    title: "App Development",
    text: "Cross-platform iOS and Android apps, from MVP to store release.",
    tags: ["React Native", "Flutter"],
  },
  {
    icon: "devops",
    title: "DevOps",
    text: "CI/CD, containers and cloud infrastructure that ship safely.",
    tags: ["Docker", "AWS", "CI/CD"],
  },
  {
    icon: "automation",
    title: "Workflow Automation",
    text: "We wire your tools together with scripts, bots and APIs so repetitive work runs itself. Fewer clicks, fewer mistakes, more time for real work.",
    tags: ["n8n", "Zapier", "Python", "APIs"],
  },
  {
    icon: "marketing",
    title: "Digital Marketing",
    text: "SEO, social media and content that bring the right customers to your door and keep them coming back.",
    tags: ["SEO", "Social", "Content", "Ads"],
  },
  {
    icon: "design",
    title: "UI/UX & Branding",
    text: "Interfaces people love, plus logos and brand identities that stand out.",
    tags: ["Figma", "Brand"],
  },
  {
    icon: "ai",
    title: "AI & Data",
    text: "Chatbots, scrapers and AI integrations that actually save time.",
    tags: ["LLMs", "Scraping"],
  },
  {
    icon: "support",
    title: "Maintenance & Support",
    text: "Updates, fixes, monitoring and hosting help after launch. We stay on call so your product keeps running smoothly and keeps getting better.",
    tags: ["Bug fixes", "Monitoring", "Hosting"],
  },
];

export const STEPS = [
  { title: "Tell us your idea", text: "Message us on WhatsApp or email. A rough idea is enough to start." },
  { title: "Scope & quote", text: "We reply within a day with a clear plan, timeline and fixed price." },
  { title: "Design & build", text: "You see progress early and often, with demos you can react to." },
  { title: "Launch & grow", text: "We deploy, hand over everything and stay around for support." },
];

export const STACK = [
  "React", "TypeScript", "Next.js", "Node.js", "Python", "Flutter", "React Native",
  "Docker", "Kubernetes", "AWS", "Vercel", "Linux", "PostgreSQL", "Figma",
  "n8n", "Zapier", "GitHub Actions", "Tailwind", "SEO", "OpenAI",
];

export const WHY = [
  { icon: "bolt" as IconName, title: "Fast, direct, no middlemen", text: "You talk to the engineers building your product, not an account manager.", dir: "left" as Dir },
  { icon: "globe" as IconName, title: "Built for the world", text: "We work across time zones and communicate clearly with clients everywhere.", dir: "up" as Dir },
  { icon: "shield" as IconName, title: "Transparent pricing", text: "Clear quotes up front, no hidden costs and no surprise invoices.", dir: "right" as Dir },
];

export const FAQ = [
  { q: "How do we get started?", a: "Send us a message on WhatsApp or email describing what you need. We will reply within 24 hours with questions or a proposal." },
  { q: "Which countries do you work with?", a: "Anywhere. Our team is fully remote and we work with clients across time zones, communicating over chat, email and video calls." },
  { q: "How does pricing work?", a: "After we understand your project we send a clear quote. Most projects are fixed-price; ongoing work can be monthly." },
  { q: "Do you offer support after launch?", a: "Yes. We offer maintenance and support plans for fixes, updates, monitoring and hosting help." },
  { q: "Can you work with our existing code or tools?", a: "Absolutely. We regularly improve existing websites and apps, set up pipelines around them and automate the tools you already use." },
];

export const STATS = [
  { value: 5, suffix: "", label: "Engineers" },
  { value: 8, suffix: "", label: "Service lines" },
  { value: 24, suffix: "h", label: "Reply time" },
  { value: 100, suffix: "%", label: "Remote" },
];

export interface Project {
  id: string;
  title: string;
  client?: string;
  category: "WordPress" | "E-commerce" | "Web App" | "Mobile App" | "Automation" | "Cybersecurity" | "DevOps";
  label?: "Client project" | "Personal project" | "Lab / demo project";
  description: string;
  tech: string[];
  year?: string;
  result?: string;
  liveUrl?: string;
  videoUrl?: string;
  isSample?: boolean;
}

export const SHOW_SAMPLES = import.meta.env.DEV;

const SAMPLE_PROJECTS: Project[] = import.meta.env.DEV ? [
  { id: "titanix-systems", title: "Operations companion app", client: "Titanix Systems", category: "Mobile App", label: "Lab / demo project", description: "Replace with your real project description.", tech: ["React Native", "Node.js"], year: "2025", isSample: true },
  { id: "gladiatr-security", title: "Secure deployment pipeline", client: "Gladiatr Security", category: "DevOps", label: "Lab / demo project", description: "Replace with your real project description.", tech: ["AWS", "Docker"], year: "2024", isSample: true },
  { id: "skyfell-logic", title: "Connected workflow suite", client: "Skyfell Logic", category: "Automation", label: "Lab / demo project", description: "Replace with your real project description.", tech: ["n8n", "APIs"], year: "2024", isSample: true },
] : [];

// Only list work you really built. Set label honestly (Client / Personal / Lab). To add a project: copy a block, fill the fields, paste the YouTube link into videoUrl. Add each new real project here and delete matching samples.
export const PROJECTS: Project[] = [
  {
    id: "ai-voice-document-assistant",
    category: "Web App",
    title: "AI Voice & Document Assistant",
    year: "2026",
    description: "A hands-free AI assistant for private documents, live web search, Gmail, and Google Calendar. Its user-scoped Corrective/Self-RAG pipeline retrieves relevant sections and verifies answers for factual grounding.",
    tech: ["FastAPI", "LangGraph", "Firebase Firestore", "BAAI/bge-small-en-v1.5"],
    liveUrl: "https://ai-assistant-nine-weld.vercel.app/",
  },
  {
    id: "snort-console",
    category: "Cybersecurity",
    title: "Snort Web Console",
    year: "2026",
    description: "A security management platform built around Snort 3, providing centralized rule management, custom rule validation, automated deployment with rollback, and real-time threat monitoring. Includes AI-powered alert explanations and inline IPS capabilities for active traffic protection.",
    tech: ["Go", "PostgreSQL", "React", "Docker", "Snort 3", "Caddy (TLS)"],
    result: "655 automated tests passing. IDS verified on a real Snort 3 sensor; IPS mode verified in a controlled lab environment.",
    liveUrl: "https://52-62-100-22.sslip.io/",
    videoUrl: "",
  },
  {
    id: "bullbear-wordpress",
    category: "WordPress",
    title: "BullBear Institute",
    year: "2026",
    description: "A professional WordPress website for BullBear Institute, showcasing its truck dispatching services, business offerings, and key information to help prospective clients understand and connect with the company.",
    tech: [],
    liveUrl: "https://next.bullbearinstitute.com/",
    videoUrl: "",
  },
  // TODO(owner): list real features and correct the real stack once confirmed.
  {
    id: "ecommerce-store",
    category: "E-commerce",
    title: "Pak Shop",
    year: "2026",
    description: "An e-commerce platform designed to provide customers with a smooth online shopping experience, from browsing products to placing orders.",
    tech: ["React", "Node.js"],
    liveUrl: "https://my-e-commerce-z5c4.onrender.com/",
    videoUrl: "",
  },
  {
    id: "mdcat-hub",
    category: "Web App",
    title: "MDCAT Hub",
    year: "2026",
    description: "An educational platform helping students prepare for the MDCAT through organized study materials, practice questions, daily challenges, weekly mock exams, and competitive quizzes. Includes dedicated reviewer and admin portals for question management, content verification, CSV imports, and community moderation.",
    tech: [],
    liveUrl: "https://mdcat-hub-eight.vercel.app/",
  },
  ...SAMPLE_PROJECTS,
];

export interface Review {
  id: string;
  name: string;
  role: string;
  company: string;
  country: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
  isPlaceholder?: boolean;
}

export const SHOW_PLACEHOLDERS = import.meta.env.DEV;

const PLACEHOLDER_REVIEWS: Review[] = SHOW_PLACEHOLDERS ? [
  {
    id: "review-placeholder-1",
    name: "Lorem Ipsum",
    role: "Dolor Sit",
    company: "Amet Consectetur",
    country: "Adipiscing",
    rating: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    date: "2025-05",
    isPlaceholder: true,
  },
  {
    id: "review-placeholder-2",
    name: "Curabitur Integer",
    role: "Duis Aute",
    company: "Excepteur Sint",
    country: "Occaecat",
    rating: 5,
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "2025-03",
    isPlaceholder: true,
  },
  {
    id: "review-placeholder-3",
    name: "Vestibulum Elit",
    role: "Sed Do",
    company: "Eiusmod Tempor",
    country: "Incididunt",
    rating: 5,
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    date: "2024-12",
    isPlaceholder: true,
  },
] : [];

/*
Copy this block into REVIEWS to add a real review:
{
  id: "review-client-name",
  name: "Client Name",
  role: "Client Role",
  company: "Client Company",
  country: "Client Country",
  rating: 5,
  text: "Approved client review text.",
  date: "2025-01",
}
*/
// To publish: add a real review (isPlaceholder omitted) with the client's permission. Set SHOW_PLACEHOLDERS = true if you want to preview placeholders on the live site.
export const REVIEWS: Review[] = [
  ...PLACEHOLDER_REVIEWS,
];
export const VISIBLE_PROJECTS = PROJECTS.filter((project) => !project.isSample || SHOW_SAMPLES);
export const VISIBLE_REVIEWS = REVIEWS.filter((review) => !review.isPlaceholder || SHOW_PLACEHOLDERS);
