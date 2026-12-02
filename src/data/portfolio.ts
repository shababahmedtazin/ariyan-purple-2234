export type ProjectCategory =
  | "Brands & Logos"
  | "Packaging & Labels"
  | "Editorial & Stationery"
  | "Posters & Events";

export interface ProjectMediaItem {
  src: string;
  caption: string;
  lightBg?: boolean;
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  client: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  year: string;
  image: string;
  lightBg?: boolean;
  cardFit?: "cover" | "contain";
  gallery: ProjectMediaItem[];
  video?: string;
  aspectClass: string;
  gridSpanClass: string;
  deliverables: string[];
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  recommendedService: string;
}

export interface BrandLogoItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  year: string;
  image: string;
  lightBg: boolean;
  description: string;
  deliverables: string[];
  recommendedService: string;
}

export interface CertificateDesignItem {
  id: string;
  index: string;
  title: string;
  institution: string;
  eventPeriod: string;
  designStyle: string;
  image: string;
  description: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  tagline: string;
  timeline: string;
  startingAt: string;
  deliverables: string[];
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const ARIAN_EMAIL = "arian@forgevisuals.studio";

export function buildArianMailto(service?: string, projectTitle?: string): string {
  const subject = projectTitle
    ? `Project Inquiry: ${service || "Design Collaboration"} (Inspired by ${projectTitle})`
    : service
      ? `Project Inquiry: ${service}`
      : "Project Inquiry — Working Together";

  const contextLine = projectTitle
    ? `I saw "${projectTitle}" in your portfolio and would love to ask about working together on a similar project.`
    : service
      ? `I visited your portfolio and would love to discuss working together on ${service}.`
      : "I visited your portfolio and would love to discuss working together on an upcoming project.";

  const body = `Hi Ariyan,\n\n${contextLine}\n\nHere is a quick note about what we are looking for:\n- Scope: ${service || "Brand Identity / Graphic Design"}\n- Timeline: \n- Brief Overview: \n\nThank you, and looking forward to hearing from you when you have a moment.\n\nWarm regards,`;

  return `mailto:${ARIAN_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "nuren-clinical-skincare",
    index: "01",
    title: "Nuren — Science, Illuminated",
    client: "Nuren Clinical Skincare",
    category: "Packaging & Labels",
    categories: ["Packaging & Labels", "Brands & Logos"],
    year: "2025",
    image: "./src/assets/drive/label_nuren/1.png",
    gallery: [
      { src: "./src/assets/drive/label_nuren/1.png", caption: "120 mL Daily Skin Solution — 3-Angle Bottle Presentation" },
      { src: "./src/assets/drive/logo/nuren.jpg", caption: "Nuren Wordmark & Tagline Lockup", lightBg: true },
      { src: "./src/assets/drive/label_nuren/nuren-label.png", caption: "100 mL Hypochlorous Acid Mist — Studio Mockup", lightBg: true },
      { src: "./src/assets/drive/label_nuren/hocl1.png", caption: "HOCL Daily Mist Spray — Bottle Variant", lightBg: true },
      { src: "./src/assets/drive/label_nuren/225.png", caption: "Full Print Label Diptych — Front & Directions" },
      { src: "./src/assets/drive/label_nuren/front-back-both.png", caption: "Minimal Copper-Rule Label Exploration", lightBg: true },
      { src: "./src/assets/drive/label_nuren/hypochlorous-acid.png", caption: "HOCL Skin Mist — Complete Wraparound Artwork" },
    ],
    aspectClass: "aspect-[16/10]",
    gridSpanClass: "md:col-span-7",
    deliverables: ["Brand Wordmark", "Bottle Label System", "Print Artwork", "3D Mockups"],
    summary:
      "A calm, clinical skincare identity and bottle label system for Nuren's Daily Skin Solution Hypochlorous Acid mist line.",
    challenge:
      "Balancing detailed ingredient, usage, and dermatological benefits within compact 100 mL and 120 mL bottle labels without crowding.",
    solution:
      "Paired a refined editorial serif wordmark with warm rose-gold metallic caps, gentle botanical cues, and structured clinical hierarchy.",
    outcome: "Delivered complete press-ready wraparound labels and realistic bottle renders across multiple label iterations.",
    recommendedService: "Packaging & Tactile Craft",
  },
  {
    id: "albatross-international",
    index: "02",
    title: "Albatross International",
    client: "Albatross International · Dhaka",
    category: "Brands & Logos",
    categories: ["Brands & Logos", "Editorial & Stationery"],
    year: "2025",
    image: "./src/assets/drive/magazine_letterhead/albatross-letterhead-mockup.png",
    gallery: [
      { src: "./src/assets/drive/magazine_letterhead/albatross-letterhead-mockup.png", caption: "Official Corporate Letterhead Presentation" },
      { src: "./src/assets/drive/logo/albatross.png", caption: "Albatross Monoline Mark & Wordmark", lightBg: true },
      { src: "./src/assets/drive/magazine_letterhead/albatross-letterhead.png", caption: "A4 Print Letterhead & Watermark Template", lightBg: true },
    ],
    aspectClass: "aspect-[4/3]",
    gridSpanClass: "md:col-span-5",
    deliverables: ["Brand Logo", "Letterhead Design", "Watermark System", "Stationery Mockups"],
    summary:
      "Monoline soaring bird emblem and clean corporate stationery crafted for Albatross International in Dhaka.",
    challenge:
      "Creating an unmistakable, versatile mark that reads cleanly at both small header scale and subtle full-page letterhead watermark opacity.",
    solution:
      "Constructed a continuous single-weight geometric bird silhouette paired with wide-tracked sans-serif typography and warm burgundy stationery accents.",
    outcome: "Adopted as the primary emblem and formal correspondence template across company communications.",
    recommendedService: "Brand Identity Systems",
  },
  {
    id: "abid-anas-aromatics",
    index: "03",
    title: "Abid Anas Aromatics",
    client: "Abid Anas Aromatics",
    category: "Packaging & Labels",
    categories: ["Packaging & Labels"],
    year: "2025",
    image: "./src/assets/drive/label_abid_anas/2.png",
    lightBg: true,
    cardFit: "contain",
    gallery: [
      { src: "./src/assets/drive/label_abid_anas/2.png", caption: "Virgin Coconut Oil (30 ml) — Bottle Render", lightBg: true },
      { src: "./src/assets/drive/label_abid_anas/2-alt.png", caption: "Virgin Coconut Oil — Full Wraparound Print Label" },
      { src: "./src/assets/drive/label_abid_anas/3.png", caption: "Lavender Oil (30 ml) — Bottle Render", lightBg: true },
      { src: "./src/assets/drive/label_abid_anas/3-alt.png", caption: "Lavender Oil — Full Wraparound Print Label" },
      { src: "./src/assets/drive/label_abid_anas/4-1.png", caption: "Sweet Almond Oil (30 ml) — Bottle Render", lightBg: true },
      { src: "./src/assets/drive/label_abid_anas/4.png", caption: "Sweet Almond Oil — Full Wraparound Print Label" },
    ],
    aspectClass: "aspect-[4/5]",
    gridSpanClass: "md:col-span-4",
    deliverables: ["3-SKU Label Suite", "Botanical Key Visuals", "Compliance Iconography", "Bottle Mockups"],
    summary:
      "Cohesive 30 mL essential oil bottle packaging and wraparound print labels across Virgin Coconut, Lavender, and Sweet Almond variants.",
    challenge:
      "Keeping every oil SKU instantly distinguishable on shelf while maintaining one unified brand family and clear usage instructions.",
    solution:
      "Built a shared layout grid crowned by the Abid Anas monogram, pairing distinct botanical color coding with crisp cold-pressed & cruelty-free icons.",
    outcome: "Prepared print-ready wraparound labels and realistic bottle previews for all three product lines.",
    recommendedService: "Packaging & Tactile Craft",
  },
  {
    id: "deshi-drops-brand",
    index: "04",
    title: "Deshi Drops — Brand & Special Editions",
    client: "Deshi Drops · Dr. Water",
    category: "Packaging & Labels",
    categories: ["Packaging & Labels", "Brands & Logos"],
    year: "2025",
    image: "./src/assets/drive/label_root/fb-cover.png",
    gallery: [
      { src: "./src/assets/drive/label_root/fb-cover.png", caption: "Deshi Drops — Facebook Brand Cover Banner" },
      { src: "./src/assets/drive/logo/deshi-drops.png", caption: "Deshi Drops Primary Brand Logo", lightBg: true },
      { src: "./src/assets/drive/posters/argentina-final.png", caption: "World Cup Argentina Edition — 560 mL Bottle Label" },
      { src: "./src/assets/drive/posters/brazil.png", caption: "World Cup Brazil Edition — 560 mL Bottle Label" },
    ],
    aspectClass: "aspect-[16/10]",
    gridSpanClass: "md:col-span-8",
    deliverables: ["Brand Logo", "Social Media Cover", "Special Edition Labels", "Print Compliance Layout"],
    summary:
      "Fresh beverage identity, social cover art, and commemorative World Cup Argentina & Brazil 560 mL bottle wraps for Deshi Drops.",
    challenge:
      "Bringing energetic football-edition artwork into standardized 560 mL beverage labels without losing BSTI, QR, and nutrition legibility.",
    solution:
      "Combined the custom water-drop logotype and textured wave backgrounds with dynamic brush strokes and clean compliance footers.",
    outcome: "Produced matched digital branding and ready-to-print special-edition bottle labels.",
    recommendedService: "Packaging & Tactile Craft",
  },
  {
    id: "udayan-ub18-diary",
    index: "05",
    title: "Udayan School UB-18 — Student Diary",
    client: "Udayan Uchcha Madhyamik Bidyalaya · Batch 2018",
    category: "Editorial & Stationery",
    categories: ["Editorial & Stationery"],
    year: "2025",
    image: "./src/assets/drive/magazine_letterhead/magazine-front.png",
    cardFit: "contain",
    video: "./src/assets/drive/magazine_letterhead/magazine-output.mp4",
    gallery: [
      { src: "./src/assets/drive/magazine_letterhead/magazine-front.png", caption: "Front Cover — Shikkharthi Diary (শিক্ষার্থী ডায়েরি)" },
      { src: "./src/assets/drive/magazine_letterhead/magazine-inside.png", caption: "Inside Memory Collage Spread — UB-18 Sections & Farewell" },
      { src: "./src/assets/drive/magazine_letterhead/magazine-back.png", caption: "Back Cover — Commemorative Quote Layout" },
    ],
    aspectClass: "aspect-[4/3]",
    gridSpanClass: "md:col-span-5",
    deliverables: ["Publication Cover", "Interior Collage Spread", "Back Cover Layout", "Motion Flip Preview"],
    summary:
      "Commemorative student diary and publication design for Udayan Uchcha Madhyamik Bidyalaya's Batch 2018.",
    challenge:
      "Honoring shared campus memories across multiple student sections (Galaxy, Niharika, Dhumketu, Ulka) inside a cohesive print piece.",
    solution:
      "Paired sunlit architectural brickwork textures and geometric Bengali frame borders with warm torn-paper group photo collages.",
    outcome: "Delivered complete front, inside spread, back print masters, and an animated page showcase.",
    recommendedService: "Editorial & Print",
  },
  {
    id: "ena-ready-mix-stationery",
    index: "06",
    title: "ENA Ready Mix & ENA Group Notepad",
    client: "ENA Group · ENA Ready Mix",
    category: "Editorial & Stationery",
    categories: ["Editorial & Stationery"],
    year: "2025",
    image: "./src/assets/drive/magazine_letterhead/mockup.jpg",
    gallery: [
      { src: "./src/assets/drive/magazine_letterhead/mockup.jpg", caption: "Spiral-Bound Corporate Notepad — Front & Back Mockup" },
      { src: "./src/assets/drive/magazine_letterhead/notepad-front.png", caption: "Front Cover Artwork — ENA Ready Mix", lightBg: true },
      { src: "./src/assets/drive/magazine_letterhead/notepad-back.jpg", caption: "Back Cover — ENA Group Plants, Fleet & Subsidiaries" },
    ],
    aspectClass: "aspect-[16/10]",
    gridSpanClass: "md:col-span-7",
    deliverables: ["Spiral Notepad Cover", "Group Directory Layout", "Vehicle & Plant Composition", "Print Mockup"],
    summary:
      "Corporate spiral-bound notepad front and back cover design uniting ENA Ready Mix operations and ENA Group subsidiaries.",
    challenge:
      "Presenting architectural landmarks, mixer fleet visuals, and eight group sister-concern logos plus four regional office addresses clearly.",
    solution:
      "Used crisp architectural line framing on the front cover and a structured four-column plant & corporate directory grid on the back.",
    outcome: "Delivered press-ready covers and tactile spiral notepad mockups for corporate distribution.",
    recommendedService: "Editorial & Print",
  },
  {
    id: "edc-jagannath-posters",
    index: "07",
    title: "Economics Debating Club — Event & EC Posters",
    client: "Dept. of Economics, Jagannath University",
    category: "Posters & Events",
    categories: ["Posters & Events"],
    year: "2026",
    image: "./src/assets/drive/posters/banner.png",
    cardFit: "contain",
    gallery: [
      { src: "./src/assets/drive/posters/banner.png", caption: "EDC Iftar 2026 — Ramadan Gathering Invitation Banner" },
      { src: "./src/assets/drive/posters/president-72.png", caption: "Executive Committee 2025–26 — President Announcement Poster" },
    ],
    aspectClass: "aspect-[4/5]",
    gridSpanClass: "md:col-span-5",
    deliverables: ["Event Invitation Poster", "Leadership Portrait Collage", "Club Announcement Art", "Social Formats"],
    summary:
      "Warm festive event banner for EDC Iftar 2026 and an editorial collage announcement for the Economics Debating Club Executive Committee.",
    challenge:
      "Giving campus club events and leadership announcements a polished visual voice suited for student sharing.",
    solution:
      "Combined lantern-lit amber geometry and readable event schedule pills with ripped-paper documentary photo collages.",
    outcome: "Published across Economics Debating Club channels at Jagannath University, Dhaka.",
    recommendedService: "Campaign Visuals",
  },
  {
    id: "campaign-and-custom-posters",
    index: "08",
    title: "Election & Custom Illustrated Posters",
    client: "Md. Annon Bin Rahman · Community Campaigns",
    category: "Posters & Events",
    categories: ["Posters & Events"],
    year: "2025",
    image: "./src/assets/drive/posters/5.png",
    gallery: [
      { src: "./src/assets/drive/posters/5.png", caption: "JNUSU Election 2025 (জকসু নির্বাচন ২০২৫) — Candidate Poster" },
      { src: "./src/assets/drive/posters/7.png", caption: "Custom 'WANTED' Parchment Poster — Editorial Photo Styling" },
    ],
    aspectClass: "aspect-[4/3]",
    gridSpanClass: "md:col-span-7",
    deliverables: ["Campaign Key Visual", "Bengali Display Typography", "Parchment Texture Art", "Print & Social Exports"],
    summary:
      "Bespoke campaign poster craft combining textured parchment layering, bold Bengali display lettering, and custom narrative poster art.",
    challenge:
      "Balancing clean candidate clarity for university election graphics alongside playful, cinematic storytelling in bespoke tribute posters.",
    solution:
      "Layered crisp portrait cutouts with torn archival textures, architectural silhouettes, and faithful typographic composition.",
    outcome: "Shared widely across campus campaign feeds and print placements.",
    recommendedService: "Campaign Visuals",
  },
];

export const BRAND_LOGOS: BrandLogoItem[] = [
  {
    id: "logo-albatross",
    index: "01",
    name: "Albatross",
    subtitle: "International Logistics & Trade",
    category: "Monoline Emblem & Wordmark",
    year: "2025",
    image: "./src/assets/drive/logo/albatross.png",
    lightBg: true,
    description:
      "A fluid single-line albatross in flight paired with clean, wide-spaced uppercase lettering built for print letterheads and corporate presence.",
    deliverables: ["Vector Symbol", "Primary Wordmark", "Letterhead Application"],
    recommendedService: "Brand Identity Systems",
  },
  {
    id: "logo-nuren",
    index: "02",
    name: "Nuren",
    subtitle: "Science, Illuminated",
    category: "Clinical Skincare Wordmark",
    year: "2025",
    image: "./src/assets/drive/logo/nuren.jpg",
    lightBg: true,
    description:
      "An understated high-contrast serif wordmark anchored by clean uppercase tracking for Nuren's clinical skincare and HOCL mist line.",
    deliverables: ["Custom Wordmark", "Tagline Lockup", "Packaging Label System"],
    recommendedService: "Brand Identity Systems",
  },
  {
    id: "logo-deshi-drops",
    index: "03",
    name: "Deshi Drops",
    subtitle: "Pure · Natural · Refreshing",
    category: "Beverage Logotype",
    year: "2025",
    image: "./src/assets/drive/logo/deshi-drops.png",
    lightBg: true,
    description:
      "A welcoming two-tone serif logotype integrating a clean water droplet and botanical leaf directly into the letterforms.",
    deliverables: ["Primary Logo", "Social Cover Visuals", "560 mL Bottle Wraps"],
    recommendedService: "Brand Identity Systems",
  },
  {
    id: "logo-prayontim",
    index: "04",
    name: "Prayontim 51 (প্রায়ন্তিম ৫১)",
    subtitle: "BUTEX Post · Batch Emblem",
    category: "Geometric Bengali Emblem",
    year: "2025",
    image: "./src/assets/drive/logo/butex-post-prayontim.png",
    lightBg: false,
    description:
      "Energetic shards and electric cyan highlights framing custom-drawn angular Bengali lettering for the BUTEX 51st batch emblem.",
    deliverables: ["Custom Bengali Lettering", "Badge Lockup", "Digital Crest"],
    recommendedService: "Brand Identity Systems",
  },
  {
    id: "logo-aurobindo",
    index: "05",
    name: "Aurobindo (অরবিন্দ)",
    subtitle: "Cultural & Craft Identity",
    category: "Calligraphic Bengali Mark",
    year: "2025",
    image: "./src/assets/drive/logo/aurobindo.png",
    lightBg: false,
    description:
      "Warm artisanal Bengali calligraphy surrounded by hand-crafted quilling floral motifs, mandala linework, and rising bird silhouettes.",
    deliverables: ["Bengali Calligraphy", "Decorative Crest", "Mixed-Media Art"],
    recommendedService: "Brand Identity Systems",
  },
  {
    id: "logo-moot",
    index: "06",
    name: "Legal & Moot Crest",
    subtitle: "Law Academy & Moot Court",
    category: "Vector Symbolic Mark",
    year: "2025",
    image: "./src/assets/drive/logo/moot.png",
    lightBg: true,
    description:
      "Sharp stencil-inspired silhouette of Lady Justice crowned by balanced scales, designed to stamp cleanly on legal certificates and badges.",
    deliverables: ["Vector Symbol", "Print-Ready Silhouette", "Editorial Stamp"],
    recommendedService: "Brand Identity Systems",
  },
];

export const CERTIFICATE_DESIGNS: CertificateDesignItem[] = [
  {
    id: "cert-intra-moot-2012",
    index: "01",
    title: "Intra Moot Competition",
    institution: "Newcastle Law Academy",
    eventPeriod: "November 2012",
    designStyle: "Ornamental Gold Corner Scrollwork & Crest Watermark",
    image: "./src/assets/drive/certificates/certi-2.png",
    description:
      "Formal participation certificate balancing warm gold filigree corner ornaments with classic serif typography and a subtle academy shield watermark.",
  },
  {
    id: "cert-debate-workshop-2023",
    index: "02",
    title: "Debate Workshop",
    institution: "Newcastle Law Academy",
    eventPeriod: "April 2023",
    designStyle: "Classic Monochrome Floral Frame & Italic Display Header",
    image: "./src/assets/drive/certificates/certi-3.png",
    description:
      "Refined cream parchment layout framed with vintage charcoal scrollwork and clear italic display headings for workshop recognition.",
  },
  {
    id: "cert-debate-comp-2013",
    index: "03",
    title: "Debate Competition",
    institution: "Newcastle Law Academy",
    eventPeriod: "April 2013",
    designStyle: "Architectural Corner Rules & Botanical Watermark Texture",
    image: "./src/assets/drive/certificates/certi-4.png",
    description:
      "Modern minimalist corner rules paired with soft floral line patterns and warm bronze typography.",
  },
  {
    id: "cert-arbitration-2012",
    index: "04",
    title: "Arbitration Workshop",
    institution: "Newcastle Law Academy",
    eventPeriod: "Aug – Sept 2012",
    designStyle: "Geometric Burgundy Ribbon Borders & Formal Portrait Format",
    image: "./src/assets/drive/certificates/certi-5.png",
    description:
      "Vertical certificate format featuring faceted plum-and-charcoal ribbon corners and structured formal spacing.",
  },
  {
    id: "cert-odr-workshop-2024",
    index: "05",
    title: "Online Dispute Resolution Workshop",
    institution: "Newcastle Law Academy",
    eventPeriod: "January 2024",
    designStyle: "Minimal Wave Linework & Deep Slate Architectural Border",
    image: "./src/assets/drive/certificates/certi-8.png",
    description:
      "Contemporary slate-blue rounded frame accented with flowing topographic contour waves and crisp geometric sans typography.",
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    number: "01",
    title: "Brand Identity Systems",
    tagline: "Clear logos, color palettes, and visual guidelines tailored to your story.",
    timeline: "4 – 6 Weeks",
    startingAt: "From $3,200",
    deliverables: [
      "Visual Direction & Moodboards",
      "Primary Logo & Monogram",
      "Typography & Color Guidelines",
      "Ready-to-Use Brand Assets",
    ],
    description:
      "Ideal for founders and growing teams who want a thoughtful, cohesive visual foundation they can build on with confidence.",
  },
  {
    number: "02",
    title: "Editorial & Print",
    tagline: "Books, certificates, diaries, posters, and print pieces crafted with care.",
    timeline: "3 – 5 Weeks",
    startingAt: "From $2,400",
    deliverables: [
      "Custom Editorial Grid & Layout",
      "Stationery, Certificates & Diaries",
      "Poster & Event Graphics",
      "Press-Ready Production Files",
    ],
    description:
      "Every page is arranged with reader comfort, clean hierarchy, and reliable print production in mind.",
  },
  {
    number: "03",
    title: "Packaging & Tactile Craft",
    tagline: "Thoughtful bottle labels and packaging that represent your product honestly.",
    timeline: "4 – 7 Weeks",
    startingAt: "From $2,800",
    deliverables: [
      "Dielines & Material Suggestions",
      "Label & Box Typography",
      "Regulatory & Icon Hierarchy",
      "3D Mockups & Visual Previews",
    ],
    description:
      "From clinical skincare and essential oil bottles to beverage wraps, packaging designed to feel welcoming in hand.",
  },
  {
    number: "04",
    title: "Campaign Visuals",
    tagline: "Consistent launch graphics, social covers, and storytelling across your channels.",
    timeline: "2 – 4 Weeks",
    startingAt: "From $1,900",
    deliverables: [
      "Campaign Key Artwork",
      "Social Banners & Event Posters",
      "Presentation & Deck Styling",
      "Adaptable Launch Templates",
    ],
    description:
      "Practical, visually cohesive campaign assets designed to help your team communicate clearly during launches and events.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Listening & Discovery",
    duration: "Week 1",
    description:
      "We begin with an open conversation about your goals, audience, and what feels authentic to your brand.",
  },
  {
    number: "02",
    title: "Exploring Directions",
    duration: "Week 2",
    description:
      "Ariyan shares two to three visual concepts—including typography, color, and sample layouts—so we can choose the best path together.",
  },
  {
    number: "03",
    title: "Careful Refinement",
    duration: "Weeks 3 – 4",
    description:
      "Through steady feedback and iteration, the chosen direction is refined across logos, labels, and everyday touchpoints.",
  },
  {
    number: "04",
    title: "Delivery & Support",
    duration: "Week 5+",
    description:
      "You receive organized source files, print-ready masters, and simple guidelines so your team can use everything smoothly.",
  },
];

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Working with Ariyan was effortless from day one. He listened closely to what our team needed for Nuren's labels and delivered clean, refined packaging ready for production.",
    author: "Nuren Skincare Team",
    role: "Product & Brand Direction",
    company: "Nuren Clinical Skincare",
  },
  {
    id: "t2",
    quote:
      "Ariyan brings patience, clarity, and real attention to detail. Our essential oil bottles came together smoothly and felt genuinely true to our natural products.",
    author: "Abid Anas Team",
    role: "Product Packaging",
    company: "Abid Anas Aromatics",
  },
  {
    id: "t3",
    quote:
      "Thoughtful, reliable, and deeply respectful of typography and layout. Ariyan crafted our workshop and competition certificates with consistent poise and care.",
    author: "Newcastle Law Academy",
    role: "Academic & Event Programs",
    company: "Certificate Design Suite",
  },
];
