export function img(id: string, w = 1600, q = 72): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export type DivisionId = "wear" | "object" | "living";
export type ProductKind =
  | "Wearable Art"
  | "Original Artwork"
  | "Limited Edition"
  | "Functional Design";

export interface Division {
  id: DivisionId;
  index: string;
  name: string;
  label: string;
  slug: string;
  tagline: string;
  intro: string;
  description: string;
  image: string;
  heroImage: string;
  accent: string;
  disciplines: string[];
  materials: string;
}

export const divisions: Division[] = [
  {
    id: "wear",
    index: "01",
    name: "FORM / WEAR",
    label: "Wear",
    slug: "wear",
    tagline: "The body as exhibition space.",
    intro:
      "Sculptural garments, artistic jewellery and limited-edition pieces designed to be worn as statements — clothing that behaves like an artwork and moves like architecture.",
    description:
      "FORM / WEAR treats the human figure as a site for exhibition. Each piece begins as a study — in drape, tension, weight and void — before it becomes a garment, an accessory or an object for the body. We work at the edge of fashion and sculpture, producing in small runs with makers who understand that a seam can be a gesture.",
    image: img("photo-1509631179647-0177331693ae", 1400),
    heroImage: img("photo-1539109136881-3be0616acf4b", 2000),
    accent: "#B7A5D8",
    disciplines: ["Sculptural tailoring", "Wearable sculpture", "Artistic jewellery", "Limited-edition garments"],
    materials: "Technical silk · recycled nylon · hand-formed brass · archival wool",
  },
  {
    id: "object",
    index: "02",
    name: "FORM / OBJECT",
    label: "Object",
    slug: "object",
    tagline: "Collectible matter, held in the hand.",
    intro:
      "Sculptures, contemporary souvenirs and functional art — objects conceived as editions, made to be collected, gifted and passed on.",
    description:
      "FORM / OBJECT is our laboratory for the collectible. We translate the language of contemporary sculpture into objects that can live on a shelf, a plinth or a table. Every edition is numbered, documented and produced with a single material intention — so that the object reads clearly at a distance and rewards attention up close.",
    image: img("photo-1549490349-8643362247b5", 1400),
    heroImage: img("photo-1577083552431-6e5fd01aa342", 2000),
    accent: "#5359D9",
    disciplines: ["Artistic sculpture", "Contemporary souvenirs", "Collectible editions", "Functional art"],
    materials: "Cast resin · brushed aluminium · hand-blown glass · ceramic",
  },
  {
    id: "living",
    index: "03",
    name: "FORM / LIVING",
    label: "Living",
    slug: "living",
    tagline: "Design that asks how you want to live.",
    intro:
      "Furniture, lighting and interior objects that bring the gallery into the everyday — functional design with an editorial point of view.",
    description:
      "FORM / LIVING extends the practice into the room. Working with small European and Indian workshops, we develop furniture and lighting that balance sculptural presence with the quiet usefulness of a well-made thing. These are pieces for people who think of a home as a collection — assembled slowly, with intent.",
    image: img("photo-1615529182904-14819c35db37", 1400),
    heroImage: img("photo-1616486338812-3dadae4b4ace", 2000),
    accent: "#B7F34A",
    disciplines: ["Artistic furniture", "Lighting", "Home décor", "Functional design"],
    materials: "Solid ash · powder-coated steel · cast concrete · blown glass",
  },
];

export interface Collection {
  slug: string;
  title: string;
  division: DivisionId;
  year: string;
  season: string;
  edition: string;
  tagline: string;
  description: string;
  cover: string;
  secondary: string;
  status: "Current" | "Archive" | "Upcoming";
  pieces: string;
}

export const collections: Collection[] = [
  {
    slug: "second-skin",
    title: "SECOND SKIN",
    division: "wear",
    year: "2026",
    season: "AW / 26",
    edition: "24 pieces",
    tagline: "A garment that remembers the body.",
    description:
      "Second Skin studies the membrane between the figure and the world. Sculpted shoulders and elongated silhouettes are cut from a single technical silk, hand-finished in our studio. The collection asks what happens when clothing stops describing the body and starts proposing a new one.",
    cover: img("photo-1529139574466-a303027c1d8b", 1600),
    secondary: img("photo-1515886657613-9f3515b0c78f", 1400),
    status: "Current",
    pieces: "04 · Wearable Art",
  },
  {
    slug: "null-form",
    title: "NULL FORM",
    division: "object",
    year: "2025",
    season: "Edition 03",
    edition: "40 editions",
    tagline: "Objects for the space between things.",
    description:
      "A series of cast forms that read differently from every angle. Null Form began as a digital study of negative space and was realised in hand-cast resin with a brushed mineral finish. Each edition is numbered and accompanied by a signed certificate of authenticity.",
    cover: img("photo-1579783902614-a3fb3927b6a5", 1600),
    secondary: img("photo-1561214115-f2f134cc4912", 1400),
    status: "Archive",
    pieces: "06 · Collectible Objects",
  },
  {
    slug: "domestic-monolith",
    title: "DOMESTIC MONOLITH",
    division: "living",
    year: "2026",
    season: "Collection 01",
    edition: "12 pieces",
    tagline: "Furniture that behaves like sculpture.",
    description:
      "Domestic Monolith is our first complete furniture collection: a seating system, a table and a lighting family built from solid ash and powder-coated steel. Monumental in silhouette, domestic in scale — designed to anchor a room without taking it over.",
    cover: img("photo-1616486338812-3dadae4b4ace", 1600),
    secondary: img("photo-1493663284031-b7e3aefcae8e", 1400),
    status: "Current",
    pieces: "05 · Functional Design",
  },
  {
    slug: "signal-bloom",
    title: "SIGNAL BLOOM",
    division: "wear",
    year: "2025",
    season: "SS / 25",
    edition: "18 pieces",
    tagline: "Colour as a transmission.",
    description:
      "An exercise in controlled interference. Signal Bloom pairs acid lime with lavender and indigo across asymmetric dresses and jewellery, treating colour the way a signal treats noise — as something to be tuned, not hidden.",
    cover: img("photo-1483985988355-763728e1935b", 1600),
    secondary: img("photo-1490481651871-ab68de25d43d", 1400),
    status: "Archive",
    pieces: "03 · Wearable Art",
  },
  {
    slug: "relic-index",
    title: "RELIC INDEX",
    division: "object",
    year: "2026",
    season: "Edition 04",
    edition: "60 editions",
    tagline: "Souvenirs from a future we haven't reached.",
    description:
      "Relic Index is a collection of contemporary souvenirs: small ceramic and glass objects that imagine what a museum of the near future might preserve. Sold individually or as a numbered set of five.",
    cover: img("photo-1578321272176-b7bbc0679853", 1600),
    secondary: img("photo-1547891654-e66ed7ebb968", 1400),
    status: "Current",
    pieces: "05 · Contemporary Souvenirs",
  },
  {
    slug: "soft-architecture",
    title: "SOFT ARCHITECTURE",
    division: "living",
    year: "2027",
    season: "Collection 02",
    edition: "In development",
    tagline: "A study in fabric, light and room.",
    description:
      "An upcoming family of lighting and textiles that borrows its logic from architecture — planes, apertures and thresholds — rendered in soft materials. Currently in prototype in the studio.",
    cover: img("photo-1600210492486-724fe5c67fb0", 1600),
    secondary: img("photo-1524758631624-e2822e304c36", 1400),
    status: "Upcoming",
    pieces: "04 · Lighting & Textiles",
  },
];

export interface Product {
  slug: string;
  name: string;
  division: DivisionId;
  collection: string;
  kind: ProductKind;
  concept: string;
  description: string;
  materials: string[];
  edition: string;
  dimensions: string;
  availability: "Available" | "Commission" | "Archive" | "Enquire";
  price: number | null;
  currency: "INR" | "EUR" | "USD";
  images: { src: string; alt: string }[];
  featured?: boolean;
  year: string;
  code: string;
  designer?: string;
  technique?: string;
  provenance?: string;
}

export const products: Product[] = [
  {
    slug: "membrane-jacket",
    name: "MEMBRANE JACKET",
    division: "wear",
    collection: "second-skin",
    kind: "Wearable Art",
    concept:
      "A garment conceived as a second skin — a single membrane that wraps, folds and closes around the body with a single seam.",
    description:
      "Cut from a continuous length of technical silk and hand-finished in the studio, the Membrane Jacket uses an asymmetric closure and a sculpted shoulder to hold its form. It is designed to be worn closed as a silhouette or open as a layer.",
    materials: ["Technical silk", "Recycled nylon lining", "Hand-finished seams"],
    edition: "Edition of 24 · No. 07 / 24",
    dimensions: "Unisex S–XL · Centre-back length 74cm",
    availability: "Available",
    price: 64000,
    currency: "INR",
    images: [
      { src: img("photo-1529139574466-a303027c1d8b", 1600), alt: "Membrane Jacket editorial view" },
      { src: img("photo-1515886657613-9f3515b0c78f", 1200), alt: "Membrane Jacket detail on figure" },
      { src: img("photo-1509631179647-0177331693ae", 1200), alt: "Membrane Jacket in motion" },
    ],
    featured: true,
    year: "2026",
    code: "FW-W-001",
  },
  {
    slug: "tension-dress",
    name: "TENSION DRESS",
    division: "wear",
    collection: "signal-bloom",
    kind: "Wearable Art",
    concept:
      "A study of tension between two points of fabric, held by a single structural cord.",
    description:
      "The Tension Dress is a sculptural column of acid-lime silk, gathered at the shoulder and released through the body. The internal cord structure allows the wearer to adjust the fall of the garment, changing its silhouette in real time.",
    materials: ["Silk crêpe", "Structural cotton cord", "Bone hardware"],
    edition: "Edition of 12 · No. 03 / 12",
    dimensions: "S–L · Adjustable length 120–140cm",
    availability: "Commission",
    price: null,
    currency: "INR",
    images: [
      { src: img("photo-1483985988355-763728e1935b", 1600), alt: "Tension Dress in signal lime" },
      { src: img("photo-1490481651871-ab68de25d43d", 1200), alt: "Tension Dress editorial" },
      { src: img("photo-1558618666-fcd25c85cd64", 1200), alt: "Tension Dress fabric study" },
    ],
    featured: true,
    year: "2025",
    code: "FW-W-014",
  },
  {
    slug: "orbit-collar",
    name: "ORBIT COLLAR",
    division: "wear",
    collection: "second-skin",
    kind: "Limited Edition",
    concept:
      "A collar as an orbit — a hand-formed brass ring that traces the line of the shoulders.",
    description:
      "Hand-formed from a single length of brass and finished with a matte patina, the Orbit Collar sits at the junction of jewellery and structure. Each piece is slightly irregular by design, recording the hand that made it.",
    materials: ["Hand-formed brass", "Matte patina finish", "Sterling silver clasp"],
    edition: "Edition of 30 · No. 11 / 30",
    dimensions: "Inner circumference 42cm · Weight 180g",
    availability: "Available",
    price: 28500,
    currency: "INR",
    images: [
      { src: img("photo-1515886657613-9f3515b0c78f", 1600), alt: "Orbit Collar worn" },
      { src: img("photo-1539109136881-3be0616acf4b", 1200), alt: "Orbit Collar detail" },
      { src: img("photo-1541961017774-22349e4a1262", 1200), alt: "Orbit Collar material study" },
    ],
    featured: true,
    year: "2026",
    code: "FW-W-022",
  },
  {
    slug: "void-veil",
    name: "VOID VEIL",
    division: "wear",
    collection: "second-skin",
    kind: "Wearable Art",
    concept:
      "Translucent layers that reveal and conceal in equal measure, inspired by the veil as an architectural screen.",
    description:
      "The Void Veil is a five-layer transparent textile object that can be worn as a headpiece, a scarf or a shoulder piece. Its density changes with movement, making the wearer's presence fluctuate between visible and hidden.",
    materials: ["Recycled organza", "Monofilament structure", "Hand-rolled edges"],
    edition: "Edition of 40 · No. 19 / 40",
    dimensions: "220 × 90cm · One size",
    availability: "Available",
    price: 19500,
    currency: "INR",
    images: [
      { src: img("photo-1509631179647-0177331693ae", 1600), alt: "Void Veil worn as headpiece" },
      { src: img("photo-1529139574466-a303027c1d8b", 1200), alt: "Void Veil in studio" },
      { src: img("photo-1539109136881-3be0616acf4b", 1200), alt: "Void Veil movement study" },
    ],
    year: "2026",
    code: "FW-W-031",
  },
  {
    slug: "null-form-i",
    name: "NULL FORM I",
    division: "object",
    collection: "null-form",
    kind: "Original Artwork",
    concept:
      "A cast study of negative space — the shape left behind when a body leaves a room.",
    description:
      "Null Form I is the first in a series of seven sculptures exploring absence. Cast in mineral resin with a brushed graphite finish, the piece presents a different silhouette from each angle and is intended to be walked around, not simply viewed.",
    materials: ["Cast mineral resin", "Graphite finish", "Steel base"],
    edition: "Original · 1 of 1",
    dimensions: "H 46 × W 32 × D 28cm · 6.4kg",
    availability: "Enquire",
    price: null,
    currency: "INR",
    images: [
      { src: img("photo-1579783902614-a3fb3927b6a5", 1600), alt: "Null Form I sculpture" },
      { src: img("photo-1561214115-f2f134cc4912", 1200), alt: "Null Form I alternate angle" },
      { src: img("photo-1549490349-8643362247b5", 1200), alt: "Null Form I installation view" },
    ],
    featured: true,
    year: "2025",
    code: "FW-O-001",
  },
  {
    slug: "signal-vessel",
    name: "SIGNAL VESSEL",
    division: "object",
    collection: "relic-index",
    kind: "Limited Edition",
    concept:
      "A vessel that holds nothing but light — a ceramic form with a single aperture.",
    description:
      "Part of Relic Index, the Signal Vessel is a hand-built ceramic object glazed in electric indigo with a raw exterior. The single opening is sized to hold a stem, a candle or simply a view. Each edition is numbered on the base.",
    materials: ["Hand-built stoneware", "Indigo glaze", "Raw exterior"],
    edition: "Edition of 25 · No. 08 / 25",
    dimensions: "H 24 × Ø 16cm · 1.9kg",
    availability: "Available",
    price: 22500,
    currency: "INR",
    images: [
      { src: img("photo-1578321272176-b7bbc0679853", 1600), alt: "Signal Vessel ceramic object" },
      { src: img("photo-1547891654-e66ed7ebb968", 1200), alt: "Signal Vessel detail" },
      { src: img("photo-1518998053901-5348d3961a04", 1200), alt: "Signal Vessel in context" },
    ],
    featured: true,
    year: "2026",
    code: "FW-O-018",
  },
  {
    slug: "relic-set",
    name: "RELIC SET / FIVE",
    division: "object",
    collection: "relic-index",
    kind: "Limited Edition",
    concept:
      "Five small objects that imagine a museum of the near future — souvenirs from a time not yet arrived.",
    description:
      "The Relic Set brings together five forms in glass, ceramic and cast metal, presented in a numbered archival box with a printed index card. Conceived as a contemporary souvenir, the set is equally at home on a collector's shelf or a gallery plinth.",
    materials: ["Blown glass", "Stoneware", "Cast aluminium", "Archival box"],
    edition: "Edition of 60 · No. 22 / 60",
    dimensions: "Box 34 × 24 × 12cm · Objects 6–14cm",
    availability: "Available",
    price: 38000,
    currency: "INR",
    images: [
      { src: img("photo-1547891654-e66ed7ebb968", 1600), alt: "Relic Set of five objects" },
      { src: img("photo-1578321272176-b7bbc0679853", 1200), alt: "Relic Set detail" },
      { src: img("photo-1513364776144-60967b0f800f", 1200), alt: "Relic Set studio materials" },
    ],
    year: "2026",
    code: "FW-O-025",
  },
  {
    slug: "monolith-chair",
    name: "MONOLITH CHAIR",
    division: "living",
    collection: "domestic-monolith",
    kind: "Functional Design",
    concept:
      "A chair reduced to two gestures — a plane for the body and a plane for the ground.",
    description:
      "The Monolith Chair is built from solid ash with a hand-oiled finish and a powder-coated steel frame. Its generous seat and upright back are designed for long conversation rather than quick seating. Made to order in our partner workshop.",
    materials: ["Solid ash", "Powder-coated steel", "Natural oil finish"],
    edition: "Edition of 24 · Made to order",
    dimensions: "H 78 × W 62 × D 58cm · Seat height 44cm",
    availability: "Available",
    price: 96000,
    currency: "INR",
    images: [
      { src: img("photo-1503602642458-232111445657", 1600), alt: "Monolith Chair in interior" },
      { src: img("photo-1540574163026-643ea20ade25", 1200), alt: "Monolith Chair detail" },
      { src: img("photo-1533090161767-e6ffed986c88", 1200), alt: "Monolith Chair in gallery setting" },
    ],
    featured: true,
    year: "2026",
    code: "FW-L-001",
  },
  {
    slug: "horizon-table",
    name: "HORIZON TABLE",
    division: "living",
    collection: "domestic-monolith",
    kind: "Functional Design",
    concept:
      "A low table whose top reads as a horizon line — a single plane held above the floor.",
    description:
      "The Horizon Table pairs a thick ash top with a minimal steel base, leaving the underside open so the piece appears to float. Available in two lengths and three finishes, each table is numbered and signed underneath.",
    materials: ["Solid ash", "Powder-coated steel", "Matte lacquer"],
    edition: "Edition of 16 · Made to order",
    dimensions: "H 32 × W 120 × D 60cm · Also 160cm",
    availability: "Commission",
    price: null,
    currency: "INR",
    images: [
      { src: img("photo-1533090161767-e6ffed986c88", 1600), alt: "Horizon Table in living space" },
      { src: img("photo-1616486338812-3dadae4b4ace", 1200), alt: "Horizon Table interior view" },
      { src: img("photo-1493663284031-b7e3aefcae8e", 1200), alt: "Horizon Table detail" },
    ],
    featured: true,
    year: "2026",
    code: "FW-L-004",
  },
  {
    slug: "aperture-lamp",
    name: "APERTURE LAMP",
    division: "living",
    collection: "soft-architecture",
    kind: "Limited Edition",
    concept:
      "A light source that borrows its logic from architecture — a single aperture in a solid form.",
    description:
      "The Aperture Lamp is a table light in cast concrete and blown glass. Light escapes through a narrow opening, casting a precise line across the room. A prototype edition, produced in a first run of twenty.",
    materials: ["Cast concrete", "Blown opal glass", "Brass fitting"],
    edition: "Edition of 20 · No. 04 / 20",
    dimensions: "H 38 × Ø 22cm · 4.1kg",
    availability: "Enquire",
    price: 54000,
    currency: "INR",
    images: [
      { src: img("photo-1524758631624-e2822e304c36", 1600), alt: "Aperture Lamp in interior" },
      { src: img("photo-1615529182904-14819c35db37", 1200), alt: "Aperture Lamp detail" },
      { src: img("photo-1567538096630-e0c55bd6374c", 1200), alt: "Aperture Lamp object study" },
    ],
    year: "2027",
    code: "FW-L-011",
  },
  {
    slug: "quiet-object-no-3",
    name: "QUIET OBJECT NO. 3",
    division: "object",
    collection: "null-form",
    kind: "Original Artwork",
    concept:
      "A small sculpture about attention — an object that asks to be looked at slowly.",
    description:
      "Quiet Object No. 3 is a hand-carved stone piece with a single polished face. It is deliberately unmonumental: a work made to sit on a desk or a windowsill, where it can be encountered daily rather than visited.",
    materials: ["Hand-carved stone", "Polished face", "Raw edges"],
    edition: "Original · 1 of 1",
    dimensions: "H 14 × W 11 × D 9cm · 1.2kg",
    availability: "Available",
    price: 32000,
    currency: "INR",
    images: [
      { src: img("photo-1518998053901-5348d3961a04", 1600), alt: "Quiet Object No. 3 sculpture" },
      { src: img("photo-1549490349-8643362247b5", 1200), alt: "Quiet Object No. 3 detail" },
      { src: img("photo-1561214115-f2f134cc4912", 1200), alt: "Quiet Object No. 3 alternate view" },
    ],
    year: "2025",
    code: "FW-O-007",
  },
  {
    slug: "continuum-mirror",
    name: "CONTINUUM MIRROR",
    division: "living",
    collection: "domestic-monolith",
    kind: "Functional Design",
    concept:
      "A mirror that refuses to be a rectangle — a functional object with the presence of a wall work.",
    description:
      "The Continuum Mirror is cut to an irregular architectural profile and framed in blackened steel. Its surface is lightly antiqued so that reflections read as images rather than information. Hung vertically or horizontally.",
    materials: ["Antiqued glass", "Blackened steel frame", "Brass fixings"],
    edition: "Edition of 30 · No. 09 / 30",
    dimensions: "H 160 × W 62cm · Landscape 92 × 140cm",
    availability: "Available",
    price: 72000,
    currency: "INR",
    images: [
      { src: img("photo-1600210492486-724fe5c67fb0", 1600), alt: "Continuum Mirror in interior" },
      { src: img("photo-1522708323590-d24dbb6b0267", 1200), alt: "Continuum Mirror detail" },
      { src: img("photo-1505691938895-1758d7feb511", 1200), alt: "Continuum Mirror room view" },
    ],
    year: "2026",
    code: "FW-L-007",
  },
];

export interface Project {
  slug: string;
  title: string;
  type: string;
  year: string;
  location: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  status: "Exhibited" | "Ongoing" | "Upcoming";
}

export const projects: Project[] = [
  {
    slug: "forms-of-absence",
    title: "FORMS OF ABSENCE",
    type: "Solo Exhibition",
    year: "2026",
    location: "Warehouse 12, Mumbai",
    summary:
      "A solo presentation of seven new sculptures and a wearable series exploring what remains when a body leaves a room.",
    description:
      "Forms of Absence brought together the Null Form sculptures with a new wearable series in a single continuous installation. Visitors moved through a sequence of rooms in which the objects were lit from below, casting long shadows that became part of the work. The exhibition was accompanied by a limited-edition publication.",
    image: img("photo-1549490349-8643362247b5", 1600),
    gallery: [
      img("photo-1579783902614-a3fb3927b6a5", 1400),
      img("photo-1531058020387-3be344556be6", 1400),
      img("photo-1547891654-e66ed7ebb968", 1400),
    ],
    status: "Exhibited",
  },
  {
    slug: "future-relics",
    title: "FUTURE RELICS",
    type: "Group Exhibition",
    year: "2025",
    location: "Kunsthalle, Berlin",
    summary:
      "A curated group show on contemporary archaeology, presenting the Relic Index souvenirs as artefacts of a speculative future.",
    description:
      "Future Relics invited twelve artists and designers to imagine the museum of the near future. FORM / FUTURE contributed a vitrine of five souvenirs, each labelled as though excavated from the present. The work considered how the everyday becomes ceremonial once it is collected.",
    image: img("photo-1561214115-f2f134cc4912", 1600),
    gallery: [
      img("photo-1578321272176-b7bbc0679853", 1400),
      img("photo-1518998053901-5348d3961a04", 1400),
      img("photo-1577083552431-6e5fd01aa342", 1400),
    ],
    status: "Exhibited",
  },
  {
    slug: "second-skin-live",
    title: "SECOND SKIN / LIVE",
    type: "Performance & Runway",
    year: "2026",
    location: "Paris Fashion Week, Off-Schedule",
    summary:
      "A live presentation in which garments were assembled and dismantled on the body by the studio team.",
    description:
      "Staged in a disused printworks, Second Skin / Live treated the runway as a studio floor. Each look was constructed in front of the audience, revealing the seams, closures and internal structures that usually remain hidden. The performance ended with the garments being returned to flat pattern.",
    image: img("photo-1539109136881-3be0616acf4b", 1600),
    gallery: [
      img("photo-1529139574466-a303027c1d8b", 1400),
      img("photo-1509631179647-0177331693ae", 1400),
      img("photo-1515886657613-9f3515b0c78f", 1400),
    ],
    status: "Ongoing",
  },
  {
    slug: "room-as-collection",
    title: "ROOM AS COLLECTION",
    type: "Installation",
    year: "2025",
    location: "Design Museum, Lisbon",
    summary:
      "A full-scale domestic interior composed entirely of FORM / FUTURE furniture and objects.",
    description:
      "Room as Collection was a commissioned installation that treated the museum as a home and the home as a collection. Furniture from Domestic Monolith was arranged with sculptures and souvenirs from the other divisions, proposing a way of living surrounded by collected objects rather than acquired ones.",
    image: img("photo-1616486338812-3dadae4b4ace", 1600),
    gallery: [
      img("photo-1615529182904-14819c35db37", 1400),
      img("photo-1493663284031-b7e3aefcae8e", 1400),
      img("photo-1524758631624-e2822e304c36", 1400),
    ],
    status: "Exhibited",
  },
  {
    slug: "signal-noise",
    title: "SIGNAL / NOISE",
    type: "Upcoming Exhibition",
    year: "2027",
    location: "Studio, Bengaluru",
    summary:
      "A forthcoming exhibition on colour as transmission, pairing the Signal Bloom archive with new digital work.",
    description:
      "Signal / Noise is currently in development. The exhibition will bring together the Signal Bloom garments, newly commissioned screen works and a collaborative sound installation. Details and dates to be announced.",
    image: img("photo-1618005182384-a83a8bd57fbe", 1600),
    gallery: [
      img("photo-1550684848-fac1c5b4e853", 1400),
      img("photo-1620121692029-d088224ddc74", 1400),
      img("photo-1614850523459-c2f4c699c52e", 1400),
    ],
    status: "Upcoming",
  },
];

export interface JournalEntry {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
  image: string;
  author: string;
}

export const journal: JournalEntry[] = [
  {
    slug: "on-making-a-garment-that-behaves-like-a-sculpture",
    title: "On making a garment that behaves like a sculpture",
    category: "Studio Notes",
    date: "12 November 2026",
    readTime: "6 min",
    excerpt:
      "A garment has to move. That single constraint changes everything about how we borrow from sculpture.",
    body: [
      "When we began FORM / WEAR, the temptation was to treat clothing as sculpture that happened to be wearable. The first samples were beautiful on a stand and hostile on a body. They did not move; they resisted. We learned quickly that the constraint of movement is not a limitation but a material.",
      "Our solution was to think in terms of structure rather than form. A sculpture holds its shape against gravity. A garment negotiates gravity with the wearer. That negotiation — through seams, closures and internal cords — became the real subject of the work.",
      "The Membrane Jacket is the clearest example. It is cut from a single length of silk so that the fabric can be gathered or released without losing its line. In the studio we describe it as a soft architecture: a plan that the body completes.",
      "This is why we resist the word 'wearable art' when it is used to mean something unwearable. The art is not in the difficulty of wearing it. The art is in how the piece changes when someone does.",
    ],
    image: img("photo-1515886657613-9f3515b0c78f", 1600),
    author: "Studio / FORM / FUTURE",
  },
  {
    slug: "the-object-as-a-form-of-memory",
    title: "The object as a form of memory",
    category: "Essay",
    date: "28 October 2026",
    readTime: "8 min",
    excerpt:
      "Why we make souvenirs — and why the souvenir is one of the most honest forms of contemporary art.",
    body: [
      "The souvenir is usually dismissed as a lesser object: a small, cheap thing that stands in for an experience. But the souvenir is also one of the oldest and most honest forms of collecting. It admits its purpose. It says: I was there, and I want to remember.",
      "Relic Index began with a simple question. If a museum of the near future were to preserve the present, what would it keep? Not the monuments, we decided, but the small objects that carry a day.",
      "Each piece in the series is deliberately modest in scale. They are made from glass, stoneware and cast metal — materials that age. They are meant to be handled, moved from shelf to shelf, and eventually inherited.",
      "We are not trying to make objects that last forever. We are trying to make objects that are worth keeping for a while. That is a different ambition, and a more honest one.",
    ],
    image: img("photo-1578321272176-b7bbc0679853", 1600),
    author: "Studio / FORM / FUTURE",
  },
  {
    slug: "field-notes-from-a-material-research-trip",
    title: "Field notes from a material research trip",
    category: "Process",
    date: "09 October 2026",
    readTime: "5 min",
    excerpt:
      "Three workshops, two countries and a week spent learning how concrete actually behaves.",
    body: [
      "We spent a week in a small foundry outside Lisbon, casting the first prototypes of the Aperture Lamp. The plan was to produce a clean, precise form. The concrete had other ideas.",
      "Casting is a conversation with a material that does not fully obey. Air pockets appear where the mould is tightest. Colour shifts with humidity. The first twenty casts were, by our original standards, failures. By the end of the week they were the most interesting objects in the studio.",
      "We kept six of them. The final edition will retain the small irregularities of the process — a record of the hand and the day. This is not a compromise. It is the point.",
      "Material research is slow, expensive and difficult to schedule. It is also the only way we know to make objects that could not have been designed on a screen.",
    ],
    image: img("photo-1513364776144-60967b0f800f", 1600),
    author: "Studio / FORM / FUTURE",
  },
  {
    slug: "a-room-is-a-collection-before-it-is-a-room",
    title: "A room is a collection before it is a room",
    category: "Living",
    date: "21 September 2026",
    readTime: "7 min",
    excerpt:
      "On the difference between furnishing a space and composing one.",
    body: [
      "There is a moment in every interior project when the room stops being a list of needs and becomes a composition. It usually happens late, when the practical decisions are made and there is nothing left to decide except what the room should feel like.",
      "Domestic Monolith was designed for that moment. The pieces are deliberately quiet enough to be combined with objects from other divisions — a chair next to a sculpture, a table under a mirror, a lamp beside a souvenir.",
      "We think of a home the way a curator thinks of a gallery: not as a container for things, but as a set of relationships between them. Scale, material and light do most of the work.",
      "The best rooms we have seen were not decorated. They were assembled, slowly, by people who knew what they were looking at.",
    ],
    image: img("photo-1616486338812-3dadae4b4ace", 1600),
    author: "Studio / FORM / FUTURE",
  },
  {
    slug: "what-we-mean-when-we-say-future",
    title: "What we mean when we say future",
    category: "Manifesto",
    date: "02 September 2026",
    readTime: "4 min",
    excerpt:
      "The future is not a style. It is a way of paying attention.",
    body: [
      "FORM / FUTURE is often described as futuristic. We understand why, and we are cautious about it. Futurism as a visual style — chrome, glow, speed — ages quickly. It becomes nostalgia with better lighting.",
      "What interests us is the future as a method: the discipline of asking what a thing could become, rather than what it currently is. A garment could be a structure. A souvenir could be an artefact. A chair could be a monument.",
      "This is why our palette is restrained and our forms are slow. We are not trying to look like the future. We are trying to think like it.",
      "The future, in our studio, is simply the present with more attention paid to it.",
    ],
    image: img("photo-1618005182384-a83a8bd57fbe", 1600),
    author: "Studio / FORM / FUTURE",
  },
];

export interface Collaboration {
  slug: string;
  partner: string;
  discipline: string;
  year: string;
  title: string;
  description: string;
  image: string;
}

export const collaborations: Collaboration[] = [
  {
    slug: "aether-architects",
    partner: "Aether Architects",
    discipline: "Architecture",
    year: "2026",
    title: "A LOBBY AS A GALLERY",
    description:
      "A commissioned lobby installation for a cultural foundation in Copenhagen, combining Domestic Monolith seating with a new site-specific sculpture.",
    image: img("photo-1487958449943-2429e8be8625", 1400),
  },
  {
    slug: "maison-verre",
    partner: "Maison Verre",
    discipline: "Glassmaking",
    year: "2025",
    title: "BLOWN EDITIONS",
    description:
      "A limited glass series developed with a fourth-generation glasshouse in Murano, translating our Relic Index forms into hand-blown vessels.",
    image: img("photo-1567538096630-e0c55bd6374c", 1400),
  },
  {
    slug: "atelier-kora",
    partner: "Atelier Kora",
    discipline: "Textiles",
    year: "2026",
    title: "WOVEN SIGNALS",
    description:
      "A textile collaboration exploring signal-lime and indigo through handloom weaving with a women-led atelier in Kutch.",
    image: img("photo-1529139574466-a303027c1d8b", 1400),
  },
  {
    slug: "nocturne-festival",
    partner: "Nocturne Festival",
    discipline: "Sound & Performance",
    year: "2025",
    title: "WEARABLE INSTRUMENTS",
    description:
      "A performance commission in which garments embedded with sensors generated live sound as the wearer moved.",
    image: img("photo-1550745165-9bc0b252726f", 1400),
  },
];

export const siteNav = [
  { label: "Collections", href: "/collections" },
  { label: "FORM / WEAR", href: "/wear" },
  { label: "FORM / OBJECT", href: "/object" },
  { label: "FORM / LIVING", href: "/living" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Collaborations", href: "/collaborations" },
  { label: "Contact", href: "/contact" },
];

export function getDivision(id: DivisionId): Division {
  return divisions.find((d) => d.id === id) ?? divisions[0];
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsByDivision(id: DivisionId): Product[] {
  return products.filter((p) => p.division === id);
}

export function collectionsByDivision(id: DivisionId): Collection[] {
  return collections.filter((c) => c.division === id);
}

export function productsByCollection(slug: string): Product[] {
  return products.filter((p) => p.collection === slug);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getJournalEntry(slug: string): JournalEntry | undefined {
  return journal.find((j) => j.slug === slug);
}

export function formatPrice(product: Product): string {
  if (product.price === null) return "Price on enquiry";
  const value = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(product.price);
  const symbol =
    product.currency === "INR" ? "₹" : product.currency === "EUR" ? "€" : "$";
  return `${symbol}${value}`;
}

export const divisionPath: Record<DivisionId, string> = {
  wear: "/wear",
  object: "/object",
  living: "/living",
};

const divisionLead: Record<DivisionId, string> = {
  wear: "Studio Atelier — Wearable Art",
  object: "Studio Atelier — Objects & Editions",
  living: "Studio Atelier — Furniture & Interiors",
};

const divisionTechnique: Record<DivisionId, string> = {
  wear: "Pattern-cut by hand, single-seam construction, hand-finished seams and closures. Each garment is fitted and adjusted in the studio before release.",
  object: "Mould-making, casting and hand-finishing. Surfaces are worked by hand, so each edition retains small variations from the process.",
  living: "Joinery and metalwork produced with partner workshops, assembled and finished by hand. Made to order to allow for material lead times.",
};

/** Attribution + production notes, with credible per-division fallbacks. */
export function getProductCredits(product: Product): {
  designer: string;
  technique: string;
  provenance: string;
} {
  return {
    designer: product.designer ?? divisionLead[product.division],
    technique: product.technique ?? divisionTechnique[product.division],
    provenance:
      product.provenance ??
      `Produced by the studio with vetted partner workshops. Documented in the FORM / FUTURE archive as ${product.code}.`,
  };
}

/** Human-readable edition descriptor used in structured data and captions. */
export function editionSummary(product: Product): string {
  if (product.kind === "Original Artwork") return `Unique work · ${product.edition}`;
  if (product.kind === "Functional Design") return `Made to order · ${product.edition}`;
  return product.edition;
}
