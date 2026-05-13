export type PropertyCategory =
  | "land"
  | "residential"
  | "commercial"
  | "investment";

export type PropertyStatus =
  | "For Sale"
  | "For Lease"
  | "New"
  | "Available"
  | "Sold";

export type Property = {
  id: string;
  title: string;
  slug: string;
  location: string;
  price: string;
  status: PropertyStatus;
  type: string;
  category: PropertyCategory;
  bedrooms?: number;
  bathrooms?: number;
  size?: string;
  shortDescription: string;
  description: string;
  features: string[];
  image: string;
  gallery: string[];
  isFeatured: boolean;
};

export const categoryLabels: Record<PropertyCategory, string> = {
  land: "Land",
  residential: "Residential",
  commercial: "Commercial",
  investment: "Investment",
};

export const properties: Property[] = [
  // ── LAND ──────────────────────────────────────────────────────────────
  {
    id: "p001",
    slug: "2-plots-ibeju-lekki",
    title: "2 Plots of Land, Ibeju-Lekki",
    location: "Lekki Free Trade Zone Corridor, Lagos",
    price: "₦15M per plot",
    status: "For Sale",
    type: "Residential land · C of O",
    category: "land",
    size: "2 plots · 1,200 sqm total",
    shortDescription:
      "Verified residential plots in the Lekki Free Trade Zone corridor — clean title, infrastructure-adjacent.",
    description:
      "Two adjoining plots in the fast-growing Ibeju-Lekki corridor, close to the Lekki Free Trade Zone, the new deep sea port, and the developing infrastructure spine. C of O in place, perimeter visible, ready for development or land-banking. Suitable for an immediate residential build or a medium-term hold while the corridor matures.",
    features: [
      "Certificate of Occupancy (C of O)",
      "Survey plan and gazette available",
      "Within Free Trade Zone corridor",
      "Tarred access road within 200m",
      "Suitable for residential development",
      "Land-bank or build-to-let potential",
    ],
    image: "",
    gallery: [],
    isFeatured: true,
  },
  {
    id: "p002",
    slug: "5-acres-farmland-mowe",
    title: "5 Acres of Farm Land, Mowe",
    location: "Mowe, Ogun State",
    price: "₦80M",
    status: "For Sale",
    type: "Agricultural land",
    category: "land",
    size: "5 acres (~20,234 sqm)",
    shortDescription:
      "Five-acre agricultural parcel on a maintained access road in Mowe, Ogun State.",
    description:
      "A contiguous five-acre parcel suitable for commercial farming, horticulture, or holding for medium-term appreciation as Mowe's industrial belt expands. Land is largely cleared, with documented boundaries and a maintained access road. Power and water are available within reach.",
    features: [
      "Deed of assignment and survey",
      "Largely cleared and accessible",
      "Documented boundaries",
      "Access to grid power within 500m",
      "Suitable for agriculture or estate",
      "Negotiable per-acre split",
    ],
    image: "",
    gallery: [],
    isFeatured: false,
  },
  {
    id: "p003",
    slug: "residential-plot-lokogoma-abuja",
    title: "Residential Plot, Lokogoma",
    location: "Lokogoma District, Abuja",
    price: "₦25M",
    status: "For Sale",
    type: "Residential plot · R of O",
    category: "land",
    size: "600 sqm",
    shortDescription:
      "Single residential plot in Lokogoma with Right of Occupancy and access to estate infrastructure.",
    description:
      "A regularised 600 sqm plot in a developing residential pocket of Lokogoma, Abuja. Right of Occupancy issued, with neighbouring builds already underway. A practical fit for a private home build in the medium term.",
    features: [
      "Right of Occupancy (R of O)",
      "Documented survey",
      "Estate access road",
      "Active neighbouring builds",
      "Power and water in the area",
      "Single-plot purchase",
    ],
    image: "",
    gallery: [],
    isFeatured: false,
  },

  // ── RESIDENTIAL ───────────────────────────────────────────────────────
  {
    id: "p004",
    slug: "4-bedroom-duplex-lekki-phase-1",
    title: "4-Bedroom Detached Duplex",
    location: "Lekki Phase 1, Lagos",
    price: "₦180M",
    status: "For Sale",
    type: "Detached duplex",
    category: "residential",
    bedrooms: 4,
    bathrooms: 5,
    size: "450 sqm",
    shortDescription:
      "Modern detached duplex in Lekki Phase 1 — 4 ensuite bedrooms, BQ, and a private compound.",
    description:
      "A contemporary detached four-bedroom duplex on a quiet Lekki Phase 1 street. All bedrooms are ensuite, with a separate BQ, fitted kitchen, family lounge, and a compact study. Private compound with parking for four cars. Move-in ready, with full documentation.",
    features: [
      "4 ensuite bedrooms",
      "Boys' quarters (BQ)",
      "Fitted kitchen with breakfast bar",
      "Family lounge and study",
      "Parking for 4 cars",
      "Solar inverter and borehole",
      "C of O documentation",
    ],
    image: "",
    gallery: [],
    isFeatured: true,
  },
  {
    id: "p005",
    slug: "3-bedroom-serviced-apartment-maitama",
    title: "3-Bedroom Serviced Apartment",
    location: "Maitama, Abuja",
    price: "₦8M / year",
    status: "For Lease",
    type: "Serviced apartment",
    category: "residential",
    bedrooms: 3,
    bathrooms: 3,
    size: "180 sqm",
    shortDescription:
      "Fully serviced 3-bedroom apartment in Maitama — concierge, power, and managed maintenance included.",
    description:
      "A serviced three-bedroom apartment in a small managed block in Maitama, Abuja. Rent covers 24-hour security, dedicated power, water, and routine maintenance. Configured for professionals and small families seeking a turnkey letting.",
    features: [
      "24-hour security and concierge",
      "Dedicated power supply",
      "Water and waste management",
      "Routine maintenance included",
      "Furnished living and kitchen",
      "Gym access on-site",
    ],
    image: "",
    gallery: [],
    isFeatured: false,
  },
  {
    id: "p006",
    slug: "5-bedroom-family-home-old-gra-ph",
    title: "5-Bedroom Family Home",
    location: "Old GRA, Port Harcourt",
    price: "₦220M",
    status: "For Sale",
    type: "Detached home",
    category: "residential",
    bedrooms: 5,
    bathrooms: 6,
    size: "600 sqm",
    shortDescription:
      "Family home in Old GRA Port Harcourt — 5 ensuite bedrooms, mature compound, full documentation.",
    description:
      "A long-tenure family home in Old GRA, Port Harcourt. Five ensuite bedrooms across two floors, a sizeable living and dining wing, separate study, fitted kitchen, and a mature compound with a small garden. Documentation is complete and ready for transfer.",
    features: [
      "5 ensuite bedrooms",
      "Separate study and family lounge",
      "Fitted kitchen and pantry",
      "Detached BQ for staff",
      "Mature garden compound",
      "Borehole and treatment plant",
      "Full title documentation",
    ],
    image: "",
    gallery: [],
    isFeatured: true,
  },

  // ── COMMERCIAL ────────────────────────────────────────────────────────
  {
    id: "p007",
    slug: "premium-office-suite-victoria-island",
    title: "Premium Office Suite",
    location: "Victoria Island, Lagos",
    price: "₦25M / year",
    status: "For Lease",
    type: "Office space",
    category: "commercial",
    size: "1,200 sqm",
    shortDescription:
      "Premium VI office suite — open-plan floor plate, dedicated power, fibre, and full building services.",
    description:
      "A 1,200 sqm open-plan office suite on a recognised Victoria Island address, with column-light floor plates, dedicated power, fibre connectivity, and on-site building services. Suitable for a single-tenant headquarters or a serviced-office operator.",
    features: [
      "Column-light open floor plate",
      "Dedicated power and ATS backup",
      "Multi-fibre internet readiness",
      "On-site building management",
      "Reserved car park bays",
      "Lift access and disabled-friendly",
      "Service charge stated upfront",
    ],
    image: "",
    gallery: [],
    isFeatured: true,
  },
  {
    id: "p008",
    slug: "retail-showroom-wuse-2",
    title: "Retail Showroom",
    location: "Wuse 2, Abuja",
    price: "₦12M / year",
    status: "For Lease",
    type: "Retail space",
    category: "commercial",
    size: "300 sqm",
    shortDescription:
      "High-visibility retail showroom in Wuse 2 with frontage parking and ground-floor signage rights.",
    description:
      "A ground-floor retail showroom on a heavily-trafficked Wuse 2 road, with continuous glass frontage, signage rights, and reserved frontage parking. A natural fit for premium retail, furniture, or auto showrooms.",
    features: [
      "Continuous glass frontage",
      "Signage rights on facade",
      "Reserved frontage parking",
      "Ground-floor unit",
      "Three-phase power supply",
      "Modular fit-out ready",
    ],
    image: "",
    gallery: [],
    isFeatured: false,
  },
  {
    id: "p009",
    slug: "industrial-warehouse-apapa",
    title: "Industrial Warehouse",
    location: "Apapa, Lagos",
    price: "₦450M",
    status: "For Sale",
    type: "Warehouse / logistics",
    category: "commercial",
    size: "5,000 sqm",
    shortDescription:
      "Five-thousand-square-metre warehouse in Apapa with container access and clear roof height.",
    description:
      "A purpose-built warehouse in Apapa offering clear span, 8m roof height, two loading bays, and direct container truck access. Suitable for logistics, FMCG distribution, or light industrial operations. Title is verified.",
    features: [
      "5,000 sqm clear span",
      "8m clear roof height",
      "Two loading bays",
      "Container truck access",
      "Three-phase power",
      "Site office and weighbridge area",
      "Verified title documentation",
    ],
    image: "",
    gallery: [],
    isFeatured: false,
  },

  // ── INVESTMENT ────────────────────────────────────────────────────────
  {
    id: "p010",
    slug: "serviced-apartment-block-ikoyi",
    title: "Serviced Apartment Block",
    location: "Ikoyi, Lagos",
    price: "Projected 12% yield",
    status: "New",
    type: "Income-generating asset",
    category: "investment",
    size: "12 units · ~5,400 sqm GFA",
    shortDescription:
      "Twelve-unit serviced apartment block in Ikoyi — completed, operational, and let to corporate tenants.",
    description:
      "A completed and fully-let serviced apartment block in Ikoyi, comprising twelve two- and three-bedroom units, common amenities, and on-site management. Currently producing rental income at a projected 12% net yield. Open to single-investor acquisition or a fractional structure.",
    features: [
      "12 serviced apartments — 2 & 3 bed",
      "Fully let to corporate tenants",
      "Projected 12% net yield",
      "On-site management in place",
      "Common amenities and gym",
      "Fractional or full acquisition",
      "Audited financials available",
    ],
    image: "",
    gallery: [],
    isFeatured: true,
  },
  {
    id: "p011",
    slug: "shortlet-portfolio-lekki",
    title: "Shortlet Portfolio",
    location: "Lekki, Lagos",
    price: "Projected 18% yield",
    status: "Available",
    type: "Operational portfolio",
    category: "investment",
    size: "8 units",
    shortDescription:
      "Eight-unit operational shortlet portfolio in Lekki — branded, channel-managed, with a 12-month track record.",
    description:
      "An operational shortlet portfolio of eight one- and two-bedroom units in central Lekki, with twelve months of trading history, established channel listings, and a managing operator. Income is documented, with a projected 18% gross yield. Available for acquisition with the operator retained.",
    features: [
      "8 furnished shortlet units",
      "12 months trading history",
      "Channel-managed bookings",
      "Operator retainable on sale",
      "Projected 18% gross yield",
      "Branded across major platforms",
    ],
    image: "",
    gallery: [],
    isFeatured: false,
  },
  {
    id: "p012",
    slug: "land-bank-epe-corridor",
    title: "Land Bank Opportunity",
    location: "Epe Corridor, Lagos",
    price: "Capital growth play",
    status: "Available",
    type: "Long-term land holding",
    category: "investment",
    size: "20 plots · ~12,000 sqm",
    shortDescription:
      "Twenty plots in the Epe corridor — capital growth play behind the next wave of Lagos infrastructure.",
    description:
      "Twenty contiguous plots in the Epe corridor, positioned behind the next wave of Lagos infrastructure investment. Suitable for patient capital seeking medium-to-long-term capital appreciation. Title is documented, with a clear perimeter and access road.",
    features: [
      "20 contiguous plots",
      "Documented title",
      "Clear perimeter and access",
      "Patient-capital horizon",
      "Subdivide and resell potential",
      "Estate development potential",
    ],
    image: "",
    gallery: [],
    isFeatured: false,
  },
];

export function getFeaturedProperties(limit = 4): Property[] {
  return properties.filter((p) => p.isFeatured).slice(0, limit);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getSimilarProperties(slug: string, limit = 3): Property[] {
  const current = getPropertyBySlug(slug);
  if (!current) return [];
  return properties
    .filter((p) => p.slug !== slug && p.category === current.category)
    .slice(0, limit);
}
