// ---------------------------------------------------------------------------
// Newangle Design Studio — central content + media helpers
// ---------------------------------------------------------------------------

/** Build an optimized Pexels image URL at a requested size. */
export const px = (id: number | string, w = 1400, h?: number) => {
  if (typeof id === 'string') return id;
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}${
    h ? `&h=${h}` : ""
  }`;
}

export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  location: string;
  category: string;
  area: string;
  year: string;
  client: string;
  scope: string;
  hero: number | string;
  cover: number | string;
  gallery: (number | string)[];
  overview: string[];
  meta: { label: string; value: string }[];
  materials: { name: string; detail: string }[];
  beforeAfter: { before: number | string; after: number | string };
  testimonial: { quote: string; author: string; role: string };
};

export const projects: Project[] = [
  {
    slug: "serene-villa",
    index: "01",
    name: "The Serene Villa",
    tagline: "A private residence bathed in calmlight",
    location: "Rajkot, Gujarat",
    category: "Luxury Villa",
    area: "8,500 sq.ft",
    year: "2024",
    client: "The Mehta Family",
    scope: "Architecture · Interior · Turnkey",
    hero: "/interior 3.jpg",
    cover: "/interior 4.jpg",
    gallery: ["/interior 4.jpg", "/interior 6.jpg", "/intirior 1.jpg", "/interior2.jpg", "/interior 7.jpg"],
    overview: [
      "Set against a quiet corner of Rajkot, The Serene Villa is a study in restraint. Floor-to-ceiling glazing dissolves the boundary between architecture and landscape, drawing the courtyard garden into every living space.",
      "We composed the interiors around a muted palette of travertine, oak and limewashed plaster, allowing natural light to become the primary material. Every junction was detailed by hand to feel inevitable rather than decorative.",
    ],
    meta: [
      { label: "Typology", value: "Private Residence" },
      { label: "Scope", value: "Architecture & Interior" },
      { label: "Duration", value: "22 Months" },
      { label: "Photography", value: "Studio Atelier" },
    ],
    materials: [
      { name: "Statuario Marble", detail: "Italian · Polished" },
      { name: "European Oak", detail: "Oiled · Fumed" },
      { name: "Travertine", detail: "Honed · Sliver-cut" },
      { name: "Brushed Brass", detail: "Patinated" },
    ],
    beforeAfter: { before: "/interior 4.jpg", after: "/interior 8.jpg" },
    testimonial: {
      quote:
        "They understood the feeling we wanted before we could name it. Walking into our home every morning still feels like the first day.",
      author: "Rajesh Mehta",
      role: "The Serene Villa, Rajkot",
    },
  },
  {
    slug: "monolith-house",
    index: "02",
    name: "Monolith House",
    tagline: "Architecture carved from a single gesture",
    location: "Ahmedabad, Gujarat",
    category: "Architecture",
    area: "6,400 sq.ft",
    year: "2023",
    client: "Private",
    scope: "Architecture · Landscape",
    hero: "/interior 6.jpg",
    cover: "/interior 7.jpg",
    gallery: ["/interior5.jpg", "/interior 8.jpg", "/interior2.jpg", "/interior 3.jpg", "/intirior 1.jpg"],
    overview: [
      "Monolith House is an exercise in mass and shadow. A single cantilevered volume appears to float above a recessed plinth of board-formed concrete, anchoring the home to its sloping site.",
      "Inside, the language of the exterior continues — deep reveals, flush detailing and a restrained material palette of charcoal stone, microcement and warm timber keep the focus on proportion and light.",
    ],
    meta: [
      { label: "Typology", value: "Single Residence" },
      { label: "Scope", value: "Architecture" },
      { label: "Duration", value: "19 Months" },
      { label: "Photography", value: "Northlight Studio" },
    ],
    materials: [
      { name: "Board-formed Concrete", detail: "Cast in place" },
      { name: "Charcoal Granite", detail: "Flamed" },
      { name: "Microcement", detail: "Troweled · Matte" },
      { name: "Blackened Steel", detail: "Powder-coated" },
    ],
    beforeAfter: { before: "/interior 4.jpg", after: "/interior 6.jpg" },
    testimonial: {
      quote:
        "Monolithic yet weightless — the house feels monumental from the street and intimate the moment you step inside. A masterclass in proportion.",
      author: "Karan Patel",
      role: "Monolith House, Ahmedabad",
    },
  },
  {
    slug: "casa-lumiere",
    index: "03",
    name: "Casa Lumière",
    tagline: "An apartment reimagined as light",
    location: "Bhuj, Gujarat",
    category: "Residential Interior",
    area: "4,800 sq.ft",
    year: "2025",
    client: "The Shah Residence",
    scope: "Interior · Styling",
    hero: "/interior 8.jpg",
    cover: "/interior2.jpg",
    gallery: ["/interior 3.jpg", "/interior5.jpg", "/interior 7.jpg", "/intirior 1.jpg", "/interior 7.jpg"],
    overview: [
      "Casa Lumière translates a generous apartment into a sequence of luminous, gallery-like rooms. Soft oak floors and limewashed walls act as a quiet canvas for a curated collection of furniture and art.",
      "Concealed lighting washes every surface evenly, dissolving shadow and creating a sense that the rooms are lit from within. The result feels timeless — neither trendy nor dated.",
    ],
    meta: [
      { label: "Typology", value: "Apartment" },
      { label: "Scope", value: "Interior & Styling" },
      { label: "Duration", value: "11 Months" },
      { label: "Photography", value: "Halcyon Imagery" },
    ],
    materials: [
      { name: "Lime Plaster", detail: "Hand-troweled" },
      { name: "European Oak", detail: "Smoked · Matte" },
      { name: "Bouclé & Linen", detail: "Upholstery" },
      { name: "Alabaster", detail: "Translucent · Backlit" },
    ],
    beforeAfter: { before: "/interior5.jpg", after: "/interior5.jpg" },
    testimonial: {
      quote:
        "Our home finally feels like a calm, considered retreat. The light alone changed the way we live in these rooms.",
      author: "Ananya Shah",
      role: "Casa Lumière, Bhuj",
    },
  },
  {
    slug: "concrete-pavilion",
    index: "04",
    name: "The Concrete Pavilion",
    tagline: "A flagship showroom for a luxury brand",
    location: "Rajkot, Gujarat",
    category: "Commercial Spaces",
    area: "12,400 sq.ft",
    year: "2023",
    client: "Confidential",
    scope: "Commercial · Turnkey",
    hero: "/interior5.jpg",
    cover: "/intirior 1.jpg",
    gallery: ["/interior5.jpg", "/interior5.jpg", "/interior 4.jpg", "/intirior 1.jpg", "/interior 7.jpg"],
    overview: [
      "Designed as a brand in built form, The Concrete Pavilion leads visitors through a choreographed journey of discovery — from a soaring double-height arrival to intimate, softly-lit product moments.",
      "Raw concrete, bronzed metal and tactile stone create a gallery-grade backdrop that elevates every object on display, while flexible lighting lets the space transform between day and evening use.",
    ],
    meta: [
      { label: "Typology", value: "Showroom / Retail" },
      { label: "Scope", value: "Commercial & Turnkey" },
      { label: "Duration", value: "14 Months" },
      { label: "Photography", value: "Form & Light" },
    ],
    materials: [
      { name: "Exposed Concrete", detail: "Board-marked" },
      { name: "Bronzed Aluminium", detail: "Anodised" },
      { name: "Nero Marquina", detail: "Polished" },
      { name: "Smoked Glass", detail: "Back-painted" },
    ],
    beforeAfter: { before: "/interior 6.jpg", after: "/interior2.jpg" },
    testimonial: {
      quote:
        "Footfall and dwell time both doubled. More importantly, the space finally communicates the value of what we sell.",
      author: "Meera Desai",
      role: "Concrete Pavilion, Rajkot",
    },
  },
  {
    slug: "lumina-penthouse",
    index: "05",
    name: "Lumina Penthouse",
    tagline: "Skyline living, distilled",
    location: "Surat, Gujarat",
    category: "Residential Interior",
    area: "5,600 sq.ft",
    year: "2025",
    client: "Private",
    scope: "Interior · 3D Visualisation",
    hero: "/interior 3.jpg",
    cover: "/interior 4.jpg",
    gallery: ["/interior 6.jpg", "/interior 7.jpg", "/interior 8.jpg", "/intirior 1.jpg", "/interior2.jpg"],
    overview: [
      "Perched above the city, Lumina Penthouse is defined by its panoramic glazing and a quiet, layered material palette that softens the drama of the skyline beyond.",
      "A continuous oak plane threads through the home, uniting kitchen, living and sleeping wings, while backlit alabaster and bespoke joinery add warmth without ornament.",
    ],
    meta: [
      { label: "Typology", value: "Penthouse" },
      { label: "Scope", value: "Interior" },
      { label: "Duration", value: "13 Months" },
      { label: "Photography", value: "Studio Aerial" },
    ],
    materials: [
      { name: "Backlit Alabaster", detail: "Translucent" },
      { name: "European Oak", detail: "Continuous Plane" },
      { name: "Brushed Brass", detail: "Inlay Detail" },
      { name: "Wool & Cashmere", detail: "Soft Layers" },
    ],
    beforeAfter: { before: "/interior 4.jpg", after: "/interior 7.jpg" },
    testimonial: {
      quote:
        "The 3D visualisations were so precise we recognised every corner before a single tile was laid. The finished home exceeded them.",
      author: "Vikram Iyer",
      role: "Lumina Penthouse, Surat",
    },
  },
  {
    slug: "verde-residence",
    index: "06",
    name: "Verde Residence",
    tagline: "Where architecture meets the landscape",
    location: "Jamnagar, Gujarat",
    category: "Architecture & Landscape",
    area: "9,200 sq.ft",
    year: "2024",
    client: "Private",
    scope: "Architecture · Landscape",
    hero: "/interior 6.jpg",
    cover: "/interior 7.jpg",
    gallery: ["/intirior 1.jpg", "/interior5.jpg", "/interior 7.jpg", "/interior5.jpg", "/interior 6.jpg"],
    overview: [
      "Verde Residence blurs the line between built and grown. Generous courtyards, reflecting pools and a layered planting strategy pull the garden deep into the plan.",
      "Deep overhangs and brise-soleil temper the harsh western sun, creating shaded terraces that extend the living areas outdoors throughout the year.",
    ],
    meta: [
      { label: "Typology", value: "Courtyard Residence" },
      { label: "Scope", value: "Architecture & Landscape" },
      { label: "Duration", value: "24 Months" },
      { label: "Photography", value: "Greenfield Studio" },
    ],
    materials: [
      { name: "Limestone", detail: "Dry-stack" },
      { name: "Iroko Timber", detail: "Weathered" },
      { name: "Corten Steel", detail: "Planters & Edges" },
      { name: "Reflecting Pool", detail: "Black-tiled" },
    ],
    beforeAfter: { before: "/interior5.jpg", after: "/interior 7.jpg" },
    testimonial: {
      quote:
        "The garden feels like part of the architecture. We live outdoors for nine months of the year now — it changed our family's rhythm.",
      author: "Siddharth Joshi",
      role: "Verde Residence, Jamnagar",
    },
  },
];

export const services = [
  {
    no: "01",
    title: "Residential Interior Design",
    short: "Homes designed around the way you live.",
    long: "From concept to the final styled vignette, we shape homes that feel personal, calm and quietly luxurious — every detail considered.",
  },
  {
    no: "02",
    title: "Commercial Spaces",
    short: "Brand experiences in built form.",
    long: "Showrooms, offices and retail environments engineered to communicate value and transform how customers feel the moment they arrive.",
  },
  {
    no: "03",
    title: "Luxury Villas",
    short: "Private residences, end to end.",
    long: "Bespoke villas designed from the ground up — architecture, interior and landscape unified into a single, coherent vision.",
  },
  {
    no: "04",
    title: "Architecture",
    short: "Form, light and proportion.",
    long: "New-build architecture rooted in timeless proportion, honest materials and a deep response to site, climate and context.",
  },
  {
    no: "05",
    title: "Landscape Design",
    short: "The garden as a continuation of the home.",
    long: "Outdoor rooms, courtyards and water features that extend the architecture outward and invite the landscape in.",
  },
  {
    no: "06",
    title: "Furniture Design",
    short: "Bespoke pieces, made to last.",
    long: "Custom joinery and furniture designed in-house and crafted by trusted makers to fit each space precisely.",
  },
  {
    no: "07",
    title: "Turnkey Solutions",
    short: "One studio, total accountability.",
    long: "A single point of contact across design, procurement and execution — delivered turnkey, on time and to budget.",
  },
  {
    no: "08",
    title: "3D Visualisation",
    short: "See it before you build it.",
    long: "Photoreal renders and walk-throughs that let you experience and approve every decision long before construction begins.",
  },
  {
    no: "09",
    title: "Project Management",
    short: "Calm, disciplined delivery.",
    long: "On-site management, vendor coordination and quality control that protect the design intent through to handover.",
  },
];

export const process = [
  { no: "01", title: "Discovery", text: "We listen deeply — to your life, your brief and the site — to define the ambitions that will shape every decision." },
  { no: "02", title: "Concept Design", text: "Big ideas, spatial relationships and a clear design narrative take form through sketches and early studies." },
  { no: "03", title: "Space Planning", text: "We choreograph the flow of light, movement and function, refining the plan until every room feels right." },
  { no: "04", title: "3D Visualisation", text: "Photoreal renders bring the concept to life so you can experience — and approve — the space before we build." },
  { no: "05", title: "Material Selection", text: "From our curated library, we select palettes of stone, wood, metal and fabric that age beautifully." },
  { no: "06", title: "Execution", text: "Our site team manages contractors, quality and timelines with discipline, protecting the design intent throughout." },
  { no: "07", title: "Final Handover", text: "Styling, styling and a final walkthrough — your space, finished to the last detail, ready to be lived in." },
];

export const stats = [
  { value: 100, suffix: "+", label: "Projects Completed" },
  { value: 12, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "K+", label: "Sq.ft Designed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export const materials = [
  { name: "Marble", spec: "Statuario · Italian", id: "/interior 8.jpg", tone: "Cool white with bold veining." },
  { name: "Wood", spec: "European Oak · Fumed", id: "/interior2.jpg", tone: "Warm grain, hand-oiled finish." },
  { name: "Stone", spec: "Travertine · Honed", id: "/interior5.jpg", tone: "Soft, tactile and timeless." },
  { name: "Concrete", spec: "Microcement · Matte", id: "/intirior 1.jpg", tone: "Seamless, monolithic surfaces." },
  { name: "Glass", spec: "Cast & Smoked", id: "/interior 3.jpg", tone: "Light, weight and reflection." },
  { name: "Lighting", spec: "Brass & Alabaster", id: "/interior 4.jpg", tone: "Sculpting space with light." },
  { name: "Fabrics", spec: "Bouclé & Linen", id: "/interior 6.jpg", tone: "Quiet texture and comfort." },
];

export const testimonials = [
  {
    quote:
      "Newangle didn't decorate our home — they understood how we wanted to feel inside it. Every visit to the studio felt like a conversation about life, not just design.",
    author: "Rajesh & Divya Mehta",
    role: "The Serene Villa · Rajkot",
    portrait: "/interior 4.jpg",
  },
  {
    quote:
      "The precision is extraordinary. Renders matched the finished rooms to the millimetre, yet the spaces feel warm, human and completely our own.",
    author: "Ananya Shah",
    role: "Casa Lumière · Bhuj",
    portrait: "/interior2.jpg",
  },
  {
    quote:
      "From the first sketch to handover, calm, organised and uncompromising. They raised the standard of what we believed was possible.",
    author: "Meera Desai",
    role: "Concrete Pavilion · Rajkot",
    portrait: "/intirior 1.jpg",
  },
];

export const instagram = [
  { id: "/interior 7.jpg", caption: "A study in light" },
  { id: "/interior 8.jpg", caption: "Quiet luxury" },
  { id: "/interior2.jpg", caption: "Material harmony" },
  { id: "/interior5.jpg", caption: "The hearth" },
  { id: "/intirior 1.jpg", caption: "Open plan" },
  { id: "/interior 3.jpg", caption: "Loft living" },
  { id: "/interior 4.jpg", caption: "Grand arrival" },
  { id: "/interior 6.jpg", caption: "Warm minimal" },
];

export const studioImages = {
  founder: "/designer1.jpg",
  about: "/interior 3.jpg",
  aboutAlt: "/interior 4.jpg",
  videoPoster: "/interior 6.jpg",
};

export const navLinks = [
  { label: "Home", id: "/" },
  { label: "Projects", id: "/projects" },
  { label: "Portfolio", id: "/portfolio" },
  { label: "About", id: "/about" },
  { label: "Contact", id: "/contact" },
];

export const marqueeWords = [
  "Architecture",
  "Interior",
  "Landscape",
  "Detail",
  "Material",
  "Light",
  "Craft",
  "Proportion",
];
