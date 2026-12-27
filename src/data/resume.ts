// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Nizamuddin",
  role: "Full-Stack Developer",
  location: "Bengaluru, India",
  email: "nizudin120@gmail.com",
  github: "https://github.com/ItsNizamuddin",
  linkedin: "https://www.linkedin.com/in/nizam-uddin-457377191/",
  // Put your résumé PDF in /public (e.g. public/Nizamuddin_Resume.pdf) and set the path here.
  // While this is null, the "Download résumé" buttons stay hidden.
  resume: null as string | null,
  openToWork: true,
  intro:
    "I'm a full-stack developer in Bengaluru with 2+ years on production SaaS. I design the database schema, write the Node.js APIs and build the React/Next.js screens on top of them.",
};

export const stats = [
  { value: "2+", label: "years on production SaaS" },
  { value: "2", label: "production platforms" },
  { value: "3", label: "layers: UI, API, data" },
];

export const about = [
  "I work at Kandra Digitals on two production platforms: Skilldeck, a SaaS platform for training companies, and Indian Flavours, a commerce and food-manufacturing ERP with a customer storefront, a staff dashboard and an Express API.",
  "I like owning a feature end to end, from the data model through the API to the UI, and then watching it in production. A lot of my time goes into server-side rendering for SEO and speed, and into tracking down production bugs so the platform stays reliable.",
  "Before that I earned an MCA from RNS Institute of Technology (CGPA 8.74) and a BCA from St Francis College (CGPA 8.52).",
];

/* ---------------- Skilldeck ---------------- */

export type Layer = "ui" | "api" | "data";

export const skilldeckLayers: { id: Layer; name: string; tech: string[] }[] = [
  { id: "ui", name: "Interface", tech: ["React", "Next.js", "TypeScript", "SSR"] },
  { id: "api", name: "API", tech: ["Node.js", "REST"] },
  { id: "data", name: "Data", tech: ["MySQL", "MongoDB"] },
];

export type SkilldeckModule = {
  id: string;
  name: string;
  area: string;
  summary: string;
  /** What I built in each layer. A missing layer means I didn't work on it for this module. */
  work: Partial<Record<Layer, string>>;
};

export const skilldeckModules: SkilldeckModule[] = [
  {
    id: "course-builder",
    name: "Course builder",
    area: "LMS",
    summary: "Where training companies put their course content together.",
    work: {
      ui: "Course builder screens in React and Next.js",
      api: "Backend APIs for courses and their content",
      data: "Database schema for courses and course content",
    },
  },
  {
    id: "quiz",
    name: "Quiz engine",
    area: "LMS",
    summary: "Quizzes inside courses: questions, and every learner's attempts.",
    work: {
      ui: "Quiz screens for creating questions and taking quizzes",
      api: "APIs for quiz questions and recording attempts",
      data: "Schema for quiz questions and user attempts",
    },
  },
  {
    id: "analytics",
    name: "Dashboards",
    area: "Analytics",
    summary: "Shows platform data to the people who run the training business.",
    work: {
      ui: "Responsive dashboards built from reusable components",
    },
  },
];

export const skilldeck = {
  name: "Skilldeck",
  company: "Kandra Digitals",
  role: "Software Developer",
  period: "Sep 2024 — Present",
  team: "4 engineers",
  tagline: "A SaaS platform for training companies.",
  description:
    "Skilldeck gives training companies one place for their learning management system (courses and quizzes) and their analytics. I work on it across the stack.",
  stack: ["Next.js", "React", "TypeScript", "Node.js", "MySQL", "MongoDB"],
  practices: [
    {
      title: "Server-side rendering",
      body: "Pages are rendered on the server with Next.js, which helps both SEO and how fast pages load.",
    },
    {
      title: "Production support",
      body: "I investigate bugs reported in production, find the cause and ship fixes to keep the platform reliable.",
    },
    {
      title: "Shared contracts",
      body: "In a 4-person team, I coordinate the APIs and data models that several SaaS modules share, so features fit together.",
    },
  ],
};

/* ---------------- Indian Flavours ---------------- */

export const indianFlavours = {
  slug: "indian-flavours",
  name: "Indian Flavours",
  company: "Kandra Digitals",
  role: "Software Developer",
  tagline: "Commerce and food-manufacturing ERP, in one monorepo.",
  description:
    "A platform that runs a food brand from farm to doorstep: a customer storefront, a staff ERP dashboard for procurement, inventory and production, and an Express API that ties them together. I work on it across the stack.",
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma",
    "MongoDB",
    "Redis",
    "BullMQ",
    "OpenSearch",
    "Zod",
    "Tailwind CSS",
    "pnpm monorepos",
    "RBAC",
  ],
  apps: [
    { name: "Storefront", tech: "Next.js", body: "The customer shop: catalog, search, checkout, payments, wallet and referrals." },
    { name: "ERP dashboard", tech: "Next.js", body: "The staff console for procurement, inventory, production, orders and analytics." },
    { name: "API", tech: "Express 5", body: "One server with separate channels for the storefront, the ERP and payment webhooks." },
  ],
  /** The procurement → finished goods → order flow, step by step. */
  flow: [
    { id: "source", name: "Vendor / farm", stage: "Procure", body: "Raw materials are sourced from vendors and farms." },
    { id: "po", name: "Purchase order", stage: "Procure", body: "Staff raise a purchase order for the materials they need." },
    { id: "grn", name: "Goods receipt", stage: "Procure", body: "Deliveries are checked by QC, then accepted or rejected." },
    { id: "lot", name: "Material lot", stage: "Stock", body: "Accepted goods become a lot with its landed cost and a ledger entry." },
    { id: "stock", name: "Warehouse stock", stage: "Stock", body: "Stock is tracked per warehouse and reserved for production." },
    { id: "batch", name: "Production batch", stage: "Make", body: "A recipe (bill of materials) drives each batch: reserve, start, log consumption, QA, complete." },
    { id: "pack", name: "Packaging run", stage: "Make", body: "Bulk output is packed into sellable SKUs." },
    { id: "sku", name: "Finished SKU stock", stage: "Sell", body: "New stock automatically fills waiting confirmed orders, first in, first out." },
    { id: "order", name: "Customer order", stage: "Sell", body: "Stock is reserved at checkout and deducted on dispatch; cancellations release it and returns add it back." },
  ],
  architecture: {
    clients: ["Storefront", "ERP dashboard", "Mobile apps", "Payment gateways"],
    channels: [
      { name: "Storefront API", note: "versioned, additive-only changes" },
      { name: "ERP API", note: "staff auth, role permissions, CSRF" },
      { name: "Webhooks", note: "HMAC-verified gateway callbacks" },
    ],
    stores: [
      { name: "PostgreSQL", owns: "Money, stock, orders, customers, access control" },
      { name: "MongoDB", owns: "Catalog content, masters, media, config" },
      { name: "Redis", owns: "Cache, job queues, live updates" },
      { name: "OpenSearch", owns: "Catalog search and logs" },
    ],
  },
  practices: [
    {
      title: "The right store for each job",
      body: "Anything that needs ACID guarantees (money, stock, orders) lives in PostgreSQL through Prisma. Flexible content and master data live in MongoDB.",
    },
    {
      title: "Safe API evolution",
      body: "The storefront API only changes additively. Breaking changes ship as a new version, and outdated mobile builds are asked to update.",
    },
    {
      title: "Validated, permissioned, audited",
      body: "Every write is validated with Zod, staff routes check role-based permissions, and changes are written to an audit log. Client prices are never trusted.",
    },
    {
      title: "Background work done right",
      body: "Emails and bulk jobs run on BullMQ queues, and scheduled jobs use Redis locks so only one server runs each one.",
    },
  ],
};

/* ---------------- Projects ---------------- */

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: string;
  tagline: string;
  description: string;
  tech: string[];
  /** Two hex colours for the generated cover art. */
  colors: [string, string];
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "learning-point",
    name: "Learning Point",
    year: "2024",
    kind: "Academic",
    tagline: "Create, share and explore educational content.",
    description:
      "A Python/Flask web app where users publish and browse learning material, with SQLAlchemy for data access and a Bootstrap interface.",
    tech: ["Python", "Flask", "SQLAlchemy", "Bootstrap"],
    colors: ["#22d3ee", "#6366f1"],
  },
  {
    slug: "scorespot",
    name: "ScoreSpot",
    year: "2022",
    kind: "Academic",
    tagline: "A full MERN-stack web app.",
    description: "An academic project built with MongoDB, Express, React and Node.js.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    colors: ["#34d399", "#0ea5e9"],
  },
  {
    slug: "discovry-organ",
    name: "Discovry Organ",
    year: "2021",
    kind: "Academic",
    tagline: "A Flask and MySQL web app.",
    description: "An academic project with a Python/Flask backend and a MySQL database.",
    tech: ["Python", "Flask", "MySQL"],
    colors: ["#f472b6", "#a855f7"],
  },
];

/* ---------------- Skills ---------------- */

export const skills: { group: string; blurb: string; items: string[] }[] = [
  { group: "Frontend", blurb: "Interfaces people use every day", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "SSR"] },
  { group: "Backend", blurb: "APIs behind the screens", items: ["Node.js", "Express", "REST APIs", "Zod", "BullMQ", "Flask"] },
  { group: "Data", blurb: "Schemas that last", items: ["PostgreSQL", "Prisma", "MySQL", "MongoDB", "Redis", "OpenSearch", "SQLAlchemy"] },
  { group: "Languages", blurb: "What I write it in", items: ["JavaScript", "TypeScript", "Python", "Java", "C++"] },
  { group: "Tools & practice", blurb: "How I work", items: ["Git", "GitHub", "pnpm monorepos", "RBAC", "OOP", "Responsive Design"] },
];

/** Where each skill shows up in my work, for the "used in" hints. */
export function usedIn(skill: string): string[] {
  const places: string[] = [];
  if (skilldeck.stack.includes(skill) || ["SSR", "REST APIs"].includes(skill)) places.push("Skilldeck");
  if (indianFlavours.stack.includes(skill)) places.push("Indian Flavours");
  for (const p of projects) if (p.tech.includes(skill)) places.push(p.name);
  return places;
}

/* ---------------- Experience & education ---------------- */

export const experience = [
  {
    title: "Software Developer",
    company: "Kandra Digitals Pvt. Ltd.",
    period: "Sep 2024 — Present",
    location: "Bengaluru",
    summary: "Full-stack work on Skilldeck and Indian Flavours.",
    points: [
      "Build full-stack features with React, Next.js and TypeScript in front and Node.js, MySQL and MongoDB behind, using SSR for SEO and performance.",
      "Work on the Skilldeck LMS course builder and quiz modules end to end: schema, APIs and UI.",
      "Work on Indian Flavours, a commerce and food-manufacturing ERP: storefront, staff dashboard and Express API in a pnpm monorepo.",
      "Build dashboards and analytics with responsive, reusable components.",
      "Find and fix production issues; coordinate shared APIs and data models in a 4-person team.",
    ],
  },
  {
    title: "Intern",
    company: "Datactor Informatics",
    period: "Dec 2019 — Jan 2020",
    location: "Bengaluru",
    summary: "Digital publishing.",
    points: ["Built XML transformation processes that turned raw data into XML for e-magazine publication."],
  },
];

export const education = [
  { degree: "Master of Computer Applications", short: "MCA", school: "RNS Institute of Technology", period: "2022 — 2024", grade: "8.74" },
  { degree: "Bachelor of Computer Applications", short: "BCA", school: "St Francis College, Bangalore City University", period: "2019 — 2022", grade: "8.52" },
];
