import {
  backend,
  web,
  market,
  blog,
  tdsb,
  rogers,
  cibc,
  openai,
  carrent,
  jobit,
  tripguide,
  wahnotes,
} from "../assets";

export const profile = {
  name: "Samir Mubituzzaman",
  headline: "Freelance Web Developer",
  // Edit this line to match your real availability; set available: false to hide the green dot.
  available: true,
  availability: "Booking new projects",
  timezone: "America/Toronto",
  location: "Durham Region, Ontario",
  email: "wahofficialcanada@gmail.com",
  linkedin: "https://www.linkedin.com/in/samir-mubituzzaman-532350237/",
  github: "https://github.com/wahclan",
  huggingface: "https://huggingface.co/WAHCLAN",
};

export const navLinks = [
  { id: "services", title: "Services" },
  { id: "work", title: "Work" },
  { id: "control", title: "Terminal" },
  { id: "process", title: "Process" },
  { id: "about", title: "About" },
  { id: "faq", title: "FAQ" },
];

// Freelance offers. Set `from` to a price like "$1,500" to show "From $1,500"; null shows "Custom quote".
const services = [
  {
    code: "01",
    title: "Landing pages",
    summary: "One fast, focused page for a launch, a campaign or a new business.",
    deliverables: ["Custom design", "Copy and SEO basics", "Contact or signup form", "Analytics"],
    from: null,
  },
  {
    code: "02",
    title: "Business websites",
    summary: "A multi-page site your team can keep up to date, built on Next.js.",
    deliverables: ["Up to ~10 pages", "Mobile-first layout", "Forms that reach your inbox", "Domain, DNS and email setup"],
    from: null,
  },
  {
    code: "03",
    title: "Web apps & dashboards",
    summary: "Logins, databases, payments and admin panels for real workflows.",
    deliverables: ["React / Next.js + TypeScript", "Auth and roles", "Stripe payments", "Postgres / MySQL / Prisma"],
    from: null,
  },
  {
    code: "04",
    title: "Accessibility audits & fixes",
    summary: "WCAG 2.2 AA and AODA reviews with the code changes to fix what's found.",
    deliverables: ["Source-level audit", "Contrast verified by calculation", "Keyboard and screen-reader fixes", "Conformance report"],
    from: null,
  },
  {
    code: "05",
    title: "Redesigns & migrations",
    summary: "Move a dated WordPress, jQuery or PHP site onto a modern stack without losing content.",
    deliverables: ["Content and URL mapping", "Redirects", "Performance tuning", "Side-by-side preview before launch"],
    from: null,
  },
  {
    code: "06",
    title: "Automation & AI features",
    summary: "Chat assistants, report generators and scripts that take repetitive work off your plate.",
    deliverables: ["OpenAI / LLM integrations", "Python automation", "Spreadsheet and API pipelines", "Internal tools"],
    from: null,
  },
];

// Reasons to hire me, shown beside the services.
const strengths = [
  { title: "Accessible by default", text: "Every build targets WCAG 2.2 AA, so more people can use it and you meet AODA." },
  { title: "IT background", text: "Six years in IT support and networking. I handle hosting, DNS, email and SSL, not just the code." },
  { title: "Fast and lean", text: "Modern frameworks, optimized images and no plugin bloat, so pages load quickly on phones." },
  { title: "You own everything", text: "Your code, domain and accounts stay in your name, with a handover doc at the end." },
];

const processSteps = [
  { step: "01", title: "Discover", text: "A short call about your goals, audience, content and budget. You get a written scope and quote." },
  { step: "02", title: "Design", text: "Wireframes, then a visual design you can click through and comment on before any build." },
  { step: "03", title: "Build", text: "Development on a private preview link that updates as I go, so there are no surprises." },
  { step: "04", title: "Launch", text: "Accessibility, speed and SEO checks, then domain, DNS, SSL and analytics set up for go-live." },
  { step: "05", title: "Support", text: "Two weeks of fixes after launch, a handover doc, and optional monthly care if you want it." },
];

const caseStudy = {
  client: "Firetronics",
  url: "https://firetronics.ca",
  title: "Rebuilding a fire & security company's website for speed and accessibility",
  summary:
    "Firetronics is an Ontario fire-protection, security and ULC-monitoring company. Its site ran on static HTML, Bootstrap, jQuery and a PHP mail script.",
  challenge: [
    "Legacy stack that was hard to update",
    "Contact form bug meant every submission returned an HTTP 400 error",
    "Accessibility issues: low contrast, hover-only menus, unlabeled form fields",
  ],
  approach: [
    "Rebuilt all 10 pages in Next.js 14, TypeScript and Tailwind CSS",
    "Moved every page's content into one data file so updates are one edit",
    "Replaced the PHP mailer with a server-side contact API",
    "Ran a full WCAG 2.2 AA remediation pass, criterion by criterion",
  ],
  results: [
    { value: "10", label: "pages rebuilt" },
    { value: "7.0:1", label: "brand-red contrast on white" },
    { value: "2.2 AA", label: "WCAG target met" },
    { value: "0", label: "broken form submissions" },
  ],
  stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Nodemailer", "Vercel"],
  before: ["Static HTML", "Bootstrap", "jQuery plugins", "PHP mail script"],
  after: ["Next.js 14 App Router", "Tailwind CSS", "TypeScript components", "Server-side contact API"],
};

const projectFilters = [
  { id: "all", label: "All" },
  { id: "client", label: "Client work" },
  { id: "web", label: "Web apps" },
  { id: "ai", label: "AI" },
  { id: "web3", label: "Web3" },
];

const faqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on the number of pages, features and how much content you already have. After a short call I send a fixed quote, so you know the full price before any work starts.",
  },
  {
    q: "How long does a project take?",
    a: "A landing page usually takes one to two weeks, and a multi-page business site three to six. Web apps depend on scope; I'll give you a timeline with the quote.",
  },
  {
    q: "Will I be able to update the site myself?",
    a: "Yes. I can set up a content editor for pages that change often, or keep content in simple files. Either way you get a short guide at handover.",
  },
  {
    q: "Do you handle hosting, domains and email?",
    a: "Yes. With my IT background I set up hosting, DNS, SSL and business email, and I can move an existing domain without downtime.",
  },
  {
    q: "What does accessible mean, and do I need it?",
    a: "It means people using keyboards, screen readers or magnification can use your site. Ontario's AODA requires it for many organizations, and it also helps SEO and conversions.",
  },
  {
    q: "Do you work with clients outside Durham Region?",
    a: "Yes. I'm based in Durham Region and happy to meet locally across the GTA, and I work remotely with clients anywhere.",
  },
];

const projectTypes = [
  "Landing page",
  "Business website",
  "Web app or dashboard",
  "Accessibility audit",
  "Redesign or migration",
  "Automation or AI",
  "Something else",
];

const budgets = ["Under $2,000", "$2,000 – $5,000", "$5,000 – $10,000", "$10,000+", "Not sure yet"];

const timelines = ["As soon as possible", "Within a month", "1–3 months", "Flexible"];

// Headline results, taken from the resume.
const stats = [
  { value: "2,000+", label: "users supported on the CIBC enterprise help desk" },
  { value: "18%", label: "higher first-call resolution from knowledge-base articles I wrote" },
  { value: "40%", label: "faster security-event resolution with Python log parsers" },
  { value: "100+", label: "Linux servers under my vulnerability remediation at Rogers" },
  { value: "200+", label: "laptops remediated and reimaged across TDSB sites" },
  { value: "15+ hrs", label: "saved per week with Python/Bash cert-expiry alerting" },
];

// Shown as grouped chips; mirrors the resume's skills section.
const skillGroups = [
  {
    title: "Web Development",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Three.js", "Prisma", "MySQL / MongoDB", "Stripe", "Vercel"],
  },
  {
    title: "Systems & Cloud",
    items: [
      "Active Directory",
      "Azure AD / Entra ID",
      "Microsoft 365",
      "Intune",
      "SharePoint",
      "Windows Server",
      "VMware vSphere",
      "Hyper-V",
      "Linux",
      "Citrix",
    ],
  },
  {
    title: "Networking & Security",
    items: [
      "Cisco routing & switching",
      "VLANs & subnetting",
      "Cisco VPN + MFA",
      "Firewalls",
      "Wireshark / tcpdump",
      "Qualys",
      "SSH hardening / fail2ban",
      "WPA2-Enterprise",
    ],
  },
  {
    title: "Service Management",
    items: ["ServiceNow", "Incident & problem management", "Knowledge-base writing", "Change windows", "Technician training"],
  },
  {
    title: "Scripting & Automation",
    items: ["Python", "PowerShell", "Bash", "C# / .NET", "SQL", "REST APIs"],
  },
  {
    title: "AI & Data",
    items: ["LLMs / OpenAI", "NLP", "PyTorch", "Transformers", "Pandas", "Excel reporting"],
  },
  {
    title: "Security & Embedded Hardware",
    items: [
      "Alarm panels (DSC)",
      "Sur-Gard receivers",
      "IP / cellular communicators",
      "Security systems",
      "Raspberry Pi",
      "Microcontroller firmware",
      "Low-voltage electronics",
    ],
  },
];

const certifications = [
  { name: "CCNP Enterprise", issuer: "Cisco" },
  { name: "CCNA", issuer: "Cisco" },
  { name: "Network+", issuer: "CompTIA" },
  { name: "A+", issuer: "CompTIA" },
  { name: "Project Management Certificate", issuer: "Google" },
  { name: "Azure Data Scientist Associate", issuer: "Microsoft" },
];

const education = {
  degree: "Bachelor of Computer Science",
  school: "Ontario Tech University",
  year: "2023",
};

const experiences = [
  {
    title: "Technical Operations Specialist",
    company_name: "Firetronics 2000 Inc. · Markham, ON",
    iconText: "FT",
    iconBg: "#ab2221",
    date: "2025 to Present",
    points: [
      "Maintain the company's VMware vSphere environment and the central-station alarm-receiver servers.",
      "Configure security and IoT devices over cellular and IP networks; support field technicians remotely on alarm-panel programming.",
      "Diagnosed a control-panel fault down to the firmware and fixed it by modifying the firmware at the hex level.",
      "Replaced manual product-support reporting with scripted Python pipelines, and built a Raspberry Pi panel-health monitor that removed a remote-access dependency.",
      "Rebuilt firetronics.ca in Next.js and brought it to WCAG 2.2 AA accessibility.",
      "Train field technicians on new products; build and bench-test monitoring panels.",
    ],
  },
  {
    title: "Technical Consultant, AI & IT Solutions",
    company_name: "Rogers Communications",
    icon: rogers,
    iconBg: "#ffffff",
    date: "June 2023 to 2025",
    points: [
      "Managed vulnerability remediation with Qualys across 100+ Linux servers, coordinating patching with NOC, network and application teams in maintenance windows.",
      "Used Wireshark and tcpdump for Layer 2/3 analysis, cutting recurring network incidents by 28%.",
      "Built Python and Bash certificate-expiry alerting that saved 15+ hours a week.",
      "Built ticket-triage automation and AI tooling with OpenAI models that cut resolution times by 25%.",
      "Analyzed contact-centre data and presented recommendations to Digital, Care and Tech Ops leadership.",
    ],
  },
  {
    title: "Help Desk Analyst",
    company_name: "CIBC",
    icon: cibc,
    iconBg: "#ffffff",
    date: "June 2021 to June 2023",
    points: [
      "Supported 2,000+ users on the enterprise help desk, handling L1/L2 incidents end to end in ServiceNow.",
      "Administered Active Directory, Azure AD, Office 365, Intune and SharePoint accounts and access.",
      "Supported Cisco VPN with MFA, Citrix, virtual machines and firewall/security tooling.",
      "Wrote knowledge-base articles for recurring issues, lifting first-call resolution by 18%.",
      "Wrote Python log parsers for security events, cutting average resolution time by 40%; C#/.NET triage automation raised team throughput 32%.",
      "Maintained Unix systems and IBM mainframe user access; onboarded new analysts.",
    ],
  },
  {
    title: "IT Assistant",
    company_name: "Toronto District School Board",
    icon: tdsb,
    iconBg: "#ffffff",
    date: "August 2020 to June 2021",
    points: [
      "Remediated and reimaged 200+ laptops across school sites, avoiding about $45,000 in replacement costs.",
      "Hardened multi-site networks with WPA2-Enterprise and switch port security.",
      "Automated reporting and tracking in Excel for the deployment team.",
    ],
  },
];

const projects = [
  {
    name: "firetronics.ca rebuild",
    category: "client",
    description:
      "Migrated a legacy Bootstrap/jQuery/PHP site to Next.js 14, TypeScript and Tailwind, then audited and fixed it to WCAG 2.2 AA: contrast, keyboard navigation, accessible forms and motion controls.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "accessibility", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: web,
    imageFit: "contain",
    source_code_link: "https://firetronics.ca",
    link_label: "Visit site",
  },
  {
    name: "Alarm-monitoring automation",
    category: "client",
    description:
      "Python tools that turn central-station exports into daily communication-trouble and exception reports, plus a Raspberry Pi agent that watches alarm-panel health over GPIO and reports over HTTP.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "raspberrypi", color: "green-text-gradient" },
      { name: "automation", color: "pink-text-gradient" },
    ],
    image: backend,
    imageFit: "contain",
  },
  {
    name: "OpenAI Chatbot",
    category: "ai",
    description:
      "A chat app on GPT-4 with custom inputs and multi-factor sign-in through Clerk.",
    tags: [
      { name: "openai", color: "green-text-gradient" },
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "clerk", color: "pink-text-gradient" },
    ],
    image: wahnotes,
    imageFit: "contain",
    source_code_link: "https://wahainote.vercel.app/",
    link_label: "Live demo",
  },
  {
    name: "Stock Helper GPT",
    category: "ai",
    description:
      "A custom GPT that reads market and index history I normalized in Python and explains buy, sell or wait signals with charts. A learning project, not financial advice.",
    tags: [
      { name: "openai", color: "blue-text-gradient" },
      { name: "python", color: "green-text-gradient" },
      { name: "data-analysis", color: "pink-text-gradient" },
    ],
    image: openai,
    source_code_link: "https://chat.openai.com/g/g-AT2htsyB4-stock-helper",
    link_label: "Open GPT",
  },
  {
    name: "Social blog",
    category: "web",
    description:
      "A Reddit-style full-stack app with a cloud database and a Redis-cached feed.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "redis", color: "green-text-gradient" },
      { name: "prisma", color: "pink-text-gradient" },
    ],
    image: blog,
    source_code_link: "https://social-wahclan.vercel.app/",
    link_label: "Live demo",
  },
  {
    name: "E-commerce store + CMS",
    category: "web",
    description:
      "Full-stack store with an admin dashboard: Next.js 13 App Router, Prisma, MySQL and Stripe checkout.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "stripe", color: "pink-text-gradient" },
    ],
    image: market,
    source_code_link: "https://wahmarketstore.vercel.app/",
    link_label: "Live demo",
  },
  {
    name: "Character chatbot (DialoGPT)",
    category: "ai",
    description:
      "Fine-tuned Microsoft DialoGPT in PyTorch on a character's dialogue to reproduce its voice; 100+ hours of GPU training. Models are on Hugging Face.",
    tags: [
      { name: "pytorch", color: "blue-text-gradient" },
      { name: "transformers", color: "green-text-gradient" },
      { name: "nlp", color: "pink-text-gradient" },
    ],
    image: tripguide,
    source_code_link: "https://huggingface.co/WAHCLAN",
    link_label: "Hugging Face",
  },
  {
    name: "NFT marketplace",
    category: "web3",
    description:
      "Mint and trade NFTs on Polygon with Solidity contracts and a React front end.",
    tags: [
      { name: "solidity", color: "blue-text-gradient" },
      { name: "polygon", color: "green-text-gradient" },
      { name: "react", color: "pink-text-gradient" },
    ],
    image: jobit,
    source_code_link: "https://wahlite.vercel.app/create-nft",
    link_label: "Live demo",
  },
  {
    name: "ETH transfer app",
    category: "web3",
    description: "Send ETH and attach a GIF to each transaction.",
    tags: [
      { name: "vite", color: "blue-text-gradient" },
      { name: "ethereum", color: "green-text-gradient" },
    ],
    image: carrent,
    source_code_link: "https://competent-kirch-afd8b9.netlify.app/",
    link_label: "Live demo",
  },
];

export {
  services,
  strengths,
  processSteps,
  caseStudy,
  projectFilters,
  faqs,
  projectTypes,
  budgets,
  timelines,
  stats,
  skillGroups,
  certifications,
  education,
  experiences,
  projects,
};
