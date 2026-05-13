export const siteConfig = {
  name: "Oriri Properties and Investment Company Ltd",
  shortName: "Oriri Properties",
  domain: "oririproperties.com.ng",
  url: "https://oririproperties.com.ng",
  tagline: "Trusted real estate across Nigeria",
  description:
    "Oriri Properties and Investment Company Ltd helps individuals, families, businesses, and investors buy, lease, manage, develop, and invest in real estate across Nigeria with confidence.",
  email: "info@oririproperties.com.ng",
  phone: "+234 707 210 9592",
  whatsapp: "2347072109592",
  address: {
    full: "28, Irewole Street, Behind Chicken Republic, Opebi, Lagos, Nigeria",
    lines: [
      "28, Irewole Street",
      "Behind Chicken Republic",
      "Opebi, Lagos, Nigeria",
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=28+Irewole+Street+Opebi+Lagos+Nigeria",
  },
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
    twitter: "",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/properties", label: "Properties" },
  { href: "/investment", label: "Investment" },
  { href: "/property-management", label: "Property Management" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  whoFor: string;
  cta: { label: string; href: string };
};

export const services: Service[] = [
  {
    slug: "agency-brokerage",
    title: "Real Estate Agency & Brokerage",
    summary:
      "Professional representation for buyers, sellers, landlords, and tenants.",
    description:
      "We sit on your side of the table — advising on price, negotiating terms, coordinating inspections, and handling paperwork from offer through closing. You get someone who acts in your interest and explains each step in plain language.",
    whoFor:
      "Anyone serious about buying, selling, or leasing — and who'd rather not navigate it alone.",
    cta: { label: "Request representation", href: "/contact" },
  },
  {
    slug: "sales-leasing",
    title: "Property Sales & Leasing",
    summary:
      "Listing and matching for verified residential, commercial, and retail properties.",
    description:
      "We list properties for sale and lease, and match buyers and tenants to options that genuinely fit. Every listing we represent is checked for title and documentation before it reaches the market — neither side walks into a surprise.",
    whoFor:
      "Owners ready to sell or let — and buyers and tenants tired of chasing properties that don't check out.",
    cta: { label: "List or browse properties", href: "/properties" },
  },
  {
    slug: "property-management",
    title: "Property Management",
    summary:
      "Tenancy, maintenance, compliance, and monthly reporting handled for you.",
    description:
      "Tenant sourcing and screening, rent collection and remittance, routine and emergency maintenance, compliance, and a short, readable monthly report. We run the day-to-day so your property earns without taking over your calendar.",
    whoFor:
      "Landlords with one property or twenty, expat owners who can't be on the ground, and investors who'd rather not chase tenants themselves.",
    cta: { label: "Hand over management", href: "/property-management" },
  },
  {
    slug: "investment-support",
    title: "Real Estate Investment Support",
    summary:
      "Researched opportunities, clear underwriting, and ongoing portfolio support.",
    description:
      "We source and structure property investments around your return targets, risk appetite, and time horizon. Every opportunity comes with the model, the assumptions, and the risks called out — so you can decide on information, not optimism.",
    whoFor:
      "First-time investors, diaspora capital, family offices, and partners building real estate exposure in Nigeria.",
    cta: { label: "Discuss an investment", href: "/investment" },
  },
  {
    slug: "land-acquisition",
    title: "Land Acquisition & Development",
    summary:
      "Source and verify land in high-potential locations with clean titles.",
    description:
      "We source land in growth corridors, verify titles and surveys, coordinate with the relevant authorities, and prepare the site for development or holding. The point is simple: avoid the common land-purchase pitfalls in Nigeria and start with a clean foundation.",
    whoFor:
      "Developers, long-term investors, and businesses planning a future build or building a land bank.",
    cta: { label: "Find land", href: "/contact" },
  },
  {
    slug: "construction-development",
    title: "Construction & Property Development",
    summary:
      "Turnkey design, build, and project management with quality oversight.",
    description:
      "From drawings to handover — design and engineering coordination, contractor management, cost control, and milestone reporting. The result is a property built to specification, on a schedule you can plan around.",
    whoFor:
      "Owners with a development brief, and investors funding residential, commercial, or mixed-use projects.",
    cta: { label: "Start a project", href: "/contact" },
  },
  {
    slug: "facility-management",
    title: "Facility Management",
    summary:
      "Operational running of estates, offices, and mixed-use facilities.",
    description:
      "Security, cleaning, utilities, vendor coordination, preventative maintenance, and tenant experience — managed daily. The building stays in shape, the people inside it stay served, and you stop fielding small fires every week.",
    whoFor:
      "Estate owners, office building owners, and corporate clients responsible for the day-to-day of a physical space.",
    cta: { label: "Request a facility audit", href: "/contact" },
  },
  {
    slug: "promotion-marketing",
    title: "Property Promotion & Marketing",
    summary:
      "Professional positioning, media, and outreach to qualified buyers and tenants.",
    description:
      "Photography, copywriting, listing strategy, and direct outreach to buyers and tenants who can actually transact. The goal is to close on the right terms — not just close quickly, and not by discounting your way to a deal.",
    whoFor:
      "Owners and developers who want to reach the right audience and protect their pricing.",
    cta: { label: "Market a property", href: "/contact" },
  },
  {
    slug: "permits-documentation",
    title: "Permits, Approvals & Documentation Support",
    summary:
      "Surveys, titles, governor's consent, building permits, and regulatory filings.",
    description:
      "Property paperwork in Nigeria is slow when it goes well and painful when it doesn't. We coordinate with surveyors, lawyers, and the relevant authorities to get yours done correctly the first time — title searches, governor's consent, building permits, registrations, and renewals.",
    whoFor:
      "Owners, buyers, and developers who'd rather not learn the system the hard way.",
    cta: { label: "Get help with paperwork", href: "/contact" },
  },
];

export const propertyCategories = [
  {
    slug: "land",
    title: "Land for Sale",
    description:
      "Verified plots with clean titles in high-growth locations across Nigeria.",
  },
  {
    slug: "homes",
    title: "Homes & Apartments",
    description:
      "Family homes, apartments, and modern residences for sale and lease.",
  },
  {
    slug: "commercial",
    title: "Commercial Properties",
    description:
      "Offices, retail spaces, and mixed-use developments for growing businesses.",
  },
  {
    slug: "investment",
    title: "Investment Properties",
    description:
      "Income-generating assets curated for long-term value and rental yield.",
  },
];

export const whyChooseOriri = [
  {
    title: "Honest counsel",
    description:
      "Clear pricing, written terms, and the same advice we'd give a family member. If a property isn't right for you, we'll say so.",
  },
  {
    title: "Verified documentation",
    description:
      "We confirm titles, surveys, and permits before any deal closes. You start with a clean foundation — not a problem to inherit later.",
  },
  {
    title: "Real market view",
    description:
      "Pricing, corridors, and timing read by people who track this market every week — not from a brochure or a desk overseas.",
  },
  {
    title: "Across the full cycle",
    description:
      "Search, transaction, management, refurbishment, resale. One team, one set of standards, fewer hand-offs.",
  },
  {
    title: "The basics, consistently",
    description:
      "Calls returned, deadlines met, paperwork done correctly the first time. Done quietly, every time.",
  },
];
