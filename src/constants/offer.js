// ─────────────────────────────────────────────────────────────
//  Packages, care plans and add-ons.
//  ALL PRICES ARE PLACEHOLDERS — set your real prices here.
//  Amounts are whole Canadian dollars; `from: true` shows "From $…".
// ─────────────────────────────────────────────────────────────

export const CURRENCY = "CAD";

export const packages = [
  {
    id: "launch",
    name: "Launch",
    tagline: "One page that converts",
    price: 1200,
    timeline: "1–2 weeks",
    features: ["Single landing page", "Mobile-first design", "Contact form to your inbox", "SEO basics + analytics", "Domain & SSL setup"],
  },
  {
    id: "business",
    name: "Business",
    tagline: "A full site for a growing business",
    price: 3500,
    timeline: "3–5 weeks",
    popular: true,
    features: ["Up to 8 pages", "Edit content yourself (CMS)", "Booking or quote forms", "WCAG 2.2 AA accessible", "Google Business + email setup"],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Store, logins or a custom web app",
    price: 7500,
    from: true,
    timeline: "6–10 weeks",
    features: ["Everything in Business", "Online store or user accounts", "Stripe payments", "CRM / tool integrations", "Admin dashboard"],
  },
];

export const customPackage = {
  id: "custom",
  name: "Custom",
  tagline: "Something different in mind",
  timeline: "Scoped together",
};

export const carePlans = [
  {
    id: "none",
    name: "No plan",
    price: 0,
    blurb: "Pay as you go for changes",
    features: ["30 days of launch support", "Changes billed hourly"],
  },
  {
    id: "essential",
    name: "Essential Care",
    price: 49,
    blurb: "Keep it secure and online",
    features: ["Hosting, SSL & uptime monitoring", "Monthly updates & backups", "30 min of edits / month"],
  },
  {
    id: "pro",
    name: "Growth Care",
    price: 129,
    popular: true,
    blurb: "Keep it improving",
    features: ["Everything in Essential", "2 hours of edits / month", "Monthly SEO & speed report", "Same-day priority support"],
  },
];

export const addons = [
  { id: "page", name: "Extra page", price: 200, per: "page" },
  { id: "french", name: "English + French", price: 600 },
  { id: "copy", name: "Copywriting", price: 300 },
  { id: "brand", name: "Logo & brand kit", price: 400 },
];

export const money = (n) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: CURRENCY, maximumFractionDigits: 0 }).format(n);

export const findPackage = (id) => packages.find((p) => p.id === id) || (id === "custom" ? customPackage : null);
export const findCare = (id) => carePlans.find((c) => c.id === id) || null;

// Live estimate for the quote builder.
export const estimate = ({ pkg, care, extras = [], extraPages = 0 }) => {
  const p = findPackage(pkg);
  const c = findCare(care);
  const addonTotal = extras.reduce((sum, id) => {
    const a = addons.find((x) => x.id === id);
    if (!a) return sum;
    return sum + (a.per ? a.price * Math.max(1, Number(extraPages) || 1) : a.price);
  }, 0);
  return {
    oneTime: p && p.price ? p.price + addonTotal : null,
    fromPrice: !!(p && p.from),
    monthly: c ? c.price : 0,
    custom: !p || p.id === "custom",
  };
};
