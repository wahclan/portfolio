import { timelines } from "../../constants";

// Every contact form is described as data. The engine in ContactForm.jsx renders,
// validates, saves drafts and sends them. Add a field or a whole form here.
//
// Field: { name, label, type, required?, options?, placeholder?, autoComplete?, hint?, cols? }
// type: text | email | tel | url | date | textarea | select | radio | checks

const you = [
  { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", cols: 1 },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", cols: 1 },
];

export const FORMS = [
  {
    id: "quote",
    code: "TX-01",
    title: "Get a quote",
    blurb: "Pick a package, see your estimate.",
    icon: "◆",
    steps: [
      {
        title: "Package",
        fields: [
          { name: "package", label: "Choose a package", type: "package", required: true },
          { name: "care", label: "Monthly care plan", type: "care", required: true },
          { name: "extras", label: "Add-ons", type: "addons" },
        ],
      },
      {
        title: "You",
        fields: [
          ...you,
          { name: "company", label: "Business name", type: "text", autoComplete: "organization" },
        ],
      },
      {
        title: "Project",
        fields: [
          { name: "current", label: "Current website, if any", type: "url", placeholder: "https://", cols: 1 },
          { name: "timeline", label: "When do you need it?", type: "select", options: timelines, cols: 1 },
          {
            name: "message",
            label: "What should the site do for you?",
            type: "textarea",
            required: true,
            minLength: 10,
            placeholder: "e.g. Get more booking requests from local customers",
          },
        ],
      },
    ],
    review: true,
    success: "Got it. I'll confirm your quote within one business day.",
  },
  {
    id: "hello",
    code: "TX-02",
    title: "Quick question",
    blurb: "Just ask.",
    icon: "✦",
    steps: [
      {
        fields: [
          ...you,
          { name: "message", label: "Your question", type: "textarea", required: true, minLength: 5 },
        ],
      },
    ],
    success: "Thanks for reaching out. I'll get back to you soon.",
  },
  {
    id: "audit",
    code: "TX-03",
    title: "Website audit",
    blurb: "Speed, SEO and accessibility check.",
    icon: "◎",
    steps: [
      {
        fields: [
          ...you,
          { name: "url", label: "Website to audit", type: "url", required: true, placeholder: "https://", autoComplete: "url" },
          {
            name: "focus",
            label: "What should I look at?",
            type: "checks",
            required: true,
            options: ["Accessibility (WCAG 2.2 / AODA)", "Speed and Core Web Vitals", "SEO basics", "Security and SSL", "Mobile layout", "Forms and email delivery"],
          },
          {
            name: "aoda",
            label: "Do you need to meet AODA requirements?",
            type: "radio",
            options: ["Yes", "No", "Not sure"],
            hint: "Many Ontario organizations with 50+ employees must have WCAG 2.0 AA websites.",
          },
          { name: "message", label: "Anything else I should know?", type: "textarea" },
        ],
      },
    ],
    success: "Audit request received. I'll take a first look and confirm scope before doing anything else.",
  },
  {
    id: "call",
    code: "TX-04",
    title: "Discovery call",
    blurb: "Free 30-minute chat.",
    icon: "◐",
    steps: [
      {
        fields: [
          ...you,
          { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", hint: "Only needed for a phone call.", cols: 1 },
          { name: "date", label: "Preferred date", type: "date", required: true, cols: 1, minToday: true },
          { name: "slot", label: "Time window (Eastern Time)", type: "radio", required: true, options: ["Morning", "Afternoon", "Evening"] },
          {
            name: "method",
            label: "How should we meet?",
            type: "radio",
            required: true,
            options: ["Video call", "Phone call", "In person (Durham / GTA)"],
          },
          { name: "message", label: "What would you like to talk about?", type: "textarea" },
        ],
      },
    ],
    success: "Call request sent. I'll email you to confirm a time.",
  },
  {
    id: "support",
    code: "TX-05",
    title: "Support & care",
    blurb: "Fixes and updates for an existing site.",
    icon: "⬢",
    steps: [
      {
        fields: [
          ...you,
          { name: "url", label: "Website", type: "url", required: true, placeholder: "https://", cols: 1 },
          {
            name: "platform",
            label: "Built with",
            type: "select",
            options: ["WordPress", "Shopify", "Wix or Squarespace", "React / Next.js", "Plain HTML", "Not sure"],
            cols: 1,
          },
          {
            name: "needs",
            label: "What do you need?",
            type: "checks",
            required: true,
            options: ["Fix something broken", "Content or design updates", "Hosting, domain, DNS or email", "Security and updates", "Ongoing monthly care"],
          },
          { name: "urgency", label: "How urgent is it?", type: "radio", required: true, options: ["Urgent: site is down", "This week", "Flexible"] },
          { name: "message", label: "Describe the issue or request", type: "textarea", required: true, minLength: 10 },
        ],
      },
    ],
    success: "Support request logged. If your site is down, I'll prioritize it.",
  },
];

export const findForm = (id) => FORMS.find((f) => f.id === id) || FORMS[0];
