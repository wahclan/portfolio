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

// Top navigation tabs (each is its own page).
export const navLinks = [
  { path: "/", title: "Home" },
  { path: "/work", title: "Work" },
  { path: "/packages", title: "Packages" },
  { path: "/about", title: "About" },
  { path: "/contact", title: "Contact" },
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
  { title: "Fast", text: "Pages that load in a blink on any phone." },
  { title: "Accessible", text: "WCAG 2.2 AA, so every customer can use it." },
  { title: "Handled", text: "Domain, hosting, email and SSL included." },
  { title: "Yours", text: "Code and accounts stay in your name." },
];

const processSteps = [
  { step: "01", title: "Discover", text: "A 30-minute call and a fixed quote." },
  { step: "02", title: "Design", text: "Click-through mockups before any code." },
  { step: "03", title: "Build", text: "A live preview link from week one." },
  { step: "04", title: "Launch", text: "Speed, SEO and accessibility checks, then go live." },
  { step: "05", title: "Care", text: "Optional monthly plan keeps it fresh." },
];

const caseStudy = {
  client: "Firetronics",
  url: "https://firetronics.ca",
  title: "A faster, accessible site for a fire & security company",
  summary: "Rebuilt a legacy jQuery and PHP site in Next.js and brought it to WCAG 2.2 AA.",
  challenge: ["Hard-to-update legacy stack", "Contact form failing on every submit", "Low contrast and keyboard traps"],
  approach: ["Rebuilt 10 pages in Next.js + Tailwind", "One data file for all content", "New server-side contact API", "Full WCAG 2.2 AA pass"],
  results: [
    { value: "10", label: "pages rebuilt" },
    { value: "2.2 AA", label: "WCAG level met" },
    { value: "7.0:1", label: "brand contrast" },
    { value: "0", label: "lost enquiries" },
  ],
  stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Vercel"],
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
    a: "Most projects fit one of the packages. After a short call you get a fixed quote, so the price never surprises you.",
  },
  {
    q: "What does the monthly care plan cover?",
    a: "Hosting and security monitoring, updates, backups and a set amount of edits each month. It's optional and you can cancel any time.",
  },
  {
    q: "How long does it take?",
    a: "Launch: 1–2 weeks. Business: 3–5 weeks. Growth: 6–10 weeks, depending on scope.",
  },
  {
    q: "Can I update the site myself?",
    a: "Yes. Business and Growth include a simple editor and a short handover guide.",
  },
  {
    q: "Do you handle domains and email?",
    a: "Yes. Domain, DNS, SSL and business email are set up for you.",
  },
  {
    q: "Do you work outside Durham Region?",
    a: "Yes. I meet locally across the GTA and work remotely with clients anywhere.",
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
