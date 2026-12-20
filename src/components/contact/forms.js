import { budgets, projectTypes, timelines } from "../../constants";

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
    title: "Project quote",
    blurb: "A new website or web app. Four quick steps.",
    icon: "◆",
    steps: [
      {
        title: "You",
        fields: [
          ...you,
          { name: "company", label: "Company or organization", type: "text", autoComplete: "organization" },
        ],
      },
      {
        title: "Scope",
        fields: [
          { name: "type", label: "What do you need?", type: "radio", required: true, options: projectTypes },
          {
            name: "features",
            label: "Features you'll want",
            type: "checks",
            options: [
              "Contact or quote forms",
              "Online booking",
              "Online store / payments",
              "Blog or news",
              "Editable content (CMS)",
              "English + French",
              "Logins / accounts",
              "Integrations (CRM, email, etc.)",
            ],
          },
          { name: "pages", label: "Roughly how many pages?", type: "select", options: ["1", "2–5", "6–10", "10+", "Not sure"], cols: 1 },
          { name: "current", label: "Current website, if any", type: "url", placeholder: "https://", cols: 1 },
        ],
      },
      {
        title: "Budget",
        fields: [
          { name: "budget", label: "Budget", type: "select", options: budgets, required: true, cols: 1 },
          { name: "timeline", label: "Timeline", type: "select", options: timelines, required: true, cols: 1 },
          {
            name: "message",
            label: "Tell me about the project",
            type: "textarea",
            required: true,
            minLength: 10,
            placeholder: "What are you building, who is it for, and what does success look like?",
          },
        ],
      },
    ],
    review: true,
    success: "Your quote request is in. I'll reply with questions or a proposal, usually within one business day.",
  },
  {
    id: "hello",
    code: "TX-02",
    title: "Quick question",
    blurb: "Not sure what you need yet? Just ask.",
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
    blurb: "An accessibility, speed and SEO check of a site you already have.",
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
    blurb: "A free 30-minute chat about your goals.",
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
    blurb: "Fixes, updates or ongoing help for an existing site.",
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
