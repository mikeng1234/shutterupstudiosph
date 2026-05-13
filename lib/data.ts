export type GalleryCategory =
  | "wedding"
  | "birthday"
  | "debut"
  | "event";

export interface GalleryCategoryMeta {
  id: GalleryCategory;
  label: string;
}

export const galleryCategories: GalleryCategoryMeta[] = [
  { id: "wedding", label: "Weddings" },
  { id: "birthday", label: "Birthdays" },
  { id: "debut", label: "Debuts" },
  { id: "event", label: "Events" },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  category?: GalleryCategory;
  createdAt?: string;
}

export interface Service {
  id: string;
  tag: string;
  title: string;
  description: string;
  priceFrom: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  event: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/Samples/wedding-1.jpg",
    alt: "Bride and groom exchanging vows at their wedding ceremony",
    width: 2048,
    height: 1365,
    category: "wedding",
  },
  {
    id: "g2",
    src: "/Samples/wedding-2.jpg",
    alt: "Wedding ceremony moment with the couple at the altar",
    width: 2048,
    height: 1365,
    category: "wedding",
  },
  {
    id: "g3",
    src: "/Samples/wedding-3.jpg",
    alt: "Wedding portrait of the newlyweds",
    width: 2048,
    height: 2048,
    category: "wedding",
  },
  {
    id: "g4",
    src: "/Samples/prenup-1.jpg",
    alt: "Couple during their pre-nuptial photoshoot session",
    width: 1080,
    height: 1080,
    caption: "Pre-nup",
    category: "wedding",
  },
  {
    id: "g5",
    src: "/Samples/prenup-2.jpg",
    alt: "Pre-nup engagement shoot in natural light",
    width: 2048,
    height: 1365,
    category: "wedding",
  },
  {
    id: "g6",
    src: "/Samples/prenup-3.jpg",
    alt: "Engaged couple posing for their pre-wedding photos",
    width: 1080,
    height: 1080,
    category: "wedding",
  },
  {
    id: "g7",
    src: "/Samples/birthday-1.jpg",
    alt: "Birthday celebration with family and friends gathered",
    width: 2048,
    height: 1365,
    category: "birthday",
  },
  {
    id: "g8",
    src: "/Samples/birthday-2.jpg",
    alt: "Decorated venue for a milestone birthday party",
    width: 2048,
    height: 1365,
    category: "birthday",
  },
  {
    id: "g9",
    src: "/Samples/birthday-3.jpg",
    alt: "Birthday celebrant blowing out cake candles",
    width: 2048,
    height: 1365,
    category: "birthday",
  },
  {
    id: "g10",
    src: "/Samples/birthday-4.jpg",
    alt: "Birthday party with balloons and confetti",
    width: 590,
    height: 590,
    category: "birthday",
  },
  {
    id: "g11",
    src: "/Samples/birthday-5.jpg",
    alt: "Family celebrating a child's birthday milestone",
    width: 2048,
    height: 1365,
    category: "birthday",
  },
  {
    id: "g12",
    src: "/Samples/birthday-6.jpg",
    alt: "Birthday cake centerpiece on a styled table",
    width: 2048,
    height: 1365,
    category: "birthday",
  },
  {
    id: "g13",
    src: "/Samples/birthday-7.jpg",
    alt: "Birthday party guests posing for a group photo",
    width: 2048,
    height: 1365,
    category: "birthday",
  },
  {
    id: "g14",
    src: "/Samples/turns18-1.jpg",
    alt: "Debutante in formal gown at her 18th birthday celebration",
    width: 1080,
    height: 1080,
    caption: "Debut",
    category: "debut",
  },
  {
    id: "g15",
    src: "/Samples/turns18-2.jpg",
    alt: "Debut celebration with cotillion dance performance",
    width: 2048,
    height: 1365,
    category: "debut",
  },
  {
    id: "g16",
    src: "/Samples/turns18-3.jpg",
    alt: "Debutante surrounded by friends at her 18th birthday",
    width: 2048,
    height: 1365,
    category: "debut",
  },
  {
    id: "g17",
    src: "/Samples/turns18-4.jpg",
    alt: "Formal portrait of debutante at her debut ceremony",
    width: 1080,
    height: 1080,
    category: "debut",
  },
  {
    id: "g18",
    src: "/Samples/turns18-5.jpg",
    alt: "Debut celebration moment with family",
    width: 1080,
    height: 1080,
    category: "debut",
  },
  {
    id: "g19",
    src: "/Samples/event-1.jpg",
    alt: "Guests gathered at a private event reception",
    width: 1080,
    height: 1080,
    category: "event",
  },
  {
    id: "g20",
    src: "/Samples/event-2.jpg",
    alt: "Live event coverage with stage and audience",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g21",
    src: "/Samples/event-3.jpg",
    alt: "Wide-angle reception venue with elegant table setup",
    width: 2048,
    height: 1152,
    category: "event",
  },
  {
    id: "g22",
    src: "/Samples/event-4.jpg",
    alt: "Reception hall during the program",
    width: 2048,
    height: 1152,
    category: "event",
  },
  {
    id: "g23",
    src: "/Samples/event-5.jpg",
    alt: "Candid moments captured at an event",
    width: 1080,
    height: 1080,
    category: "event",
  },
  {
    id: "g24",
    src: "/Samples/event-6.jpg",
    alt: "Event attendees engaged in conversation",
    width: 1080,
    height: 1080,
    category: "event",
  },
  {
    id: "g25",
    src: "/Samples/event-7.jpg",
    alt: "Stage lighting and decor during an event program",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g26",
    src: "/Samples/event-8.jpg",
    alt: "Event venue set up for a formal celebration",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g27",
    src: "/Samples/event-9.jpg",
    alt: "Audience and host interaction during an event",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g28",
    src: "/Samples/event-10.jpg",
    alt: "Event coverage — guests enjoying the celebration",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g29",
    src: "/Samples/event-11.jpg",
    alt: "Detailed event decor and venue setup",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g30",
    src: "/Samples/event-12.jpg",
    alt: "Performers on stage at a private event",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g31",
    src: "/Samples/event-13.jpg",
    alt: "Reception toast with guests raising glasses",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g32",
    src: "/Samples/event-14.jpg",
    alt: "Candid laughter shared between event guests",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g33",
    src: "/Samples/event-15.jpg",
    alt: "Wide event shot of the full venue",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g34",
    src: "/Samples/company-event-1.jpg",
    alt: "Corporate event with executives addressing the room",
    width: 2048,
    height: 1365,
    caption: "Corporate",
    category: "event",
  },
  {
    id: "g35",
    src: "/Samples/company-event-2.jpg",
    alt: "Corporate gathering with attendees networking",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g36",
    src: "/Samples/baptism-1.jpg",
    alt: "Baptism ceremony with the priest blessing the child",
    width: 2048,
    height: 1365,
    caption: "Baptism",
    category: "event",
  },
  {
    id: "g37",
    src: "/Samples/baptism-2.jpg",
    alt: "Family at the church during a baptism service",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g38",
    src: "/Samples/baptism-3.jpg",
    alt: "Godparents holding the child during baptism",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g39",
    src: "/Samples/baptism-4.jpg",
    alt: "Quiet candid moment during a baptism mass",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g40",
    src: "/Samples/baptism-5.jpg",
    alt: "Baptism celebration with family at the reception",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g41",
    src: "/Samples/baptism-6.jpg",
    alt: "Newly baptized child held by their parents",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g42",
    src: "/Samples/festival-1.jpg",
    alt: "SM Pampanga Castaway Festival mainstage performance",
    width: 2048,
    height: 1365,
    caption: "Castaway Festival",
    category: "event",
  },
  {
    id: "g43",
    src: "/Samples/festival-2.jpg",
    alt: "Crowd at SM Pampanga Castaway Festival",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g44",
    src: "/Samples/festival-3.jpg",
    alt: "Festival performer on stage with stage lighting",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g45",
    src: "/Samples/festival-4.jpg",
    alt: "Castaway Festival crowd cheering with hands raised",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g46",
    src: "/Samples/festival-5.jpg",
    alt: "Festival stage with full crowd at dusk",
    width: 2048,
    height: 1365,
    category: "event",
  },
  {
    id: "g47",
    src: "/Samples/festival-6.jpg",
    alt: "Aerial view of the Castaway Festival crowd",
    width: 2048,
    height: 1365,
    category: "event",
  },
];

export const services: Service[] = [
  {
    id: "s1",
    tag: "Signature",
    title: "Weddings",
    description:
      "Full-day coverage with two photographers, an heirloom album, and a hand-edited gallery delivered within 4 weeks.",
    priceFrom: "From ₱85,000",
  },
  {
    id: "s2",
    tag: "Intimate",
    title: "Engagement & Pre-nup",
    description:
      "A 3-hour storytelling session on location of your choice. Includes 60+ retouched images and a custom slideshow.",
    priceFrom: "From ₱25,000",
  },
  {
    id: "s3",
    tag: "Personal",
    title: "Portraits & Family",
    description:
      "Editorial-style portrait sessions for individuals, couples, and families. Studio or outdoor.",
    priceFrom: "From ₱18,000",
  },
  {
    id: "s4",
    tag: "Brand",
    title: "Commercial & Editorial",
    description:
      "Lifestyle and product photography for brands, hotels, and editorial features.",
    priceFrom: "On request",
  },
  {
    id: "s5",
    tag: "Milestones",
    title: "Events & Debuts",
    description:
      "Birthdays, debuts, and corporate gatherings — documented with editorial discretion.",
    priceFrom: "From ₱35,000",
  },
  {
    id: "s6",
    tag: "Heirloom",
    title: "Albums & Prints",
    description:
      "Italian-bound albums, framed fine-art prints, and archival USB heirloom boxes.",
    priceFrom: "From ₱8,500",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "They didn't just take photos — they preserved the way our wedding day actually felt. Every detail, every glance.",
    name: "Carla & Miguel",
    event: "Wedding, Tagaytay",
  },
  {
    id: "t2",
    quote:
      "The most unobtrusive, professional team we've worked with. The final gallery left us speechless.",
    name: "Anika Reyes",
    event: "Brand Campaign",
  },
  {
    id: "t3",
    quote:
      "Worth every peso. Our family portraits feel like art — not snapshots.",
    name: "The Dela Cruz Family",
    event: "Family Portraits",
  },
];
