export type Pro = {
  id: string;
  name: string;
  role: string;
  category: "photographer" | "solicitor" | "stylist" | "valuer" | "videographer" | "copywriter" | "auctioneer" | "inspector";
  city: string;
  rating: number;
  reviews: number;
  fromPrice: number; // cents
  blurb: string;
  bullets: string[];
  avatar: string;
};

export const PRO_CATEGORIES = [
  { id: "photographer", label: "Photographer", desc: "Hero shots, twilight, drone, floor plans." },
  { id: "videographer", label: "Videographer", desc: "Cinematic walkthrough + reels for socials." },
  { id: "solicitor", label: "Solicitor / Conveyancer", desc: "Contract of sale, settlement, legal." },
  { id: "stylist", label: "Property stylist", desc: "Furniture hire, styling, staging." },
  { id: "valuer", label: "Valuer", desc: "Independent market appraisal you can trust." },
  { id: "copywriter", label: "Listing copywriter", desc: "Punchy headlines, hero descriptions." },
  { id: "auctioneer", label: "Auctioneer", desc: "Run a real auction at your property." },
  { id: "inspector", label: "Building inspector", desc: "Pre-listing reports buyers love." },
] as const;

const av = (n: number) =>
  `https://i.pravatar.cc/120?img=${n}`;

export const PROS: Pro[] = [
  { id: "p1", name: "Maya Chen", role: "Real estate photographer", category: "photographer", city: "Sydney", rating: 4.9, reviews: 184, fromPrice: 39000,
    blurb: "Editorial-style real estate photography. Same-day delivery on most shoots.",
    bullets: ["20 hero photos", "Drone aerials", "Twilight option", "24h turnaround"], avatar: av(47) },
  { id: "p2", name: "Lewis Tran", role: "Photographer + drone", category: "photographer", city: "Sydney", rating: 4.8, reviews: 96, fromPrice: 29000,
    blurb: "Affordable, fast, and reliable. CASA-licensed drone operator.",
    bullets: ["15 photos + drone", "Floor plan extra", "Same-day delivery"], avatar: av(12) },
  { id: "p3", name: "Avery Films", role: "Property videographer", category: "videographer", city: "Sydney", rating: 5.0, reviews: 41, fromPrice: 89000,
    blurb: "Cinematic walkthroughs and 30-second reels for Instagram and TikTok.",
    bullets: ["2-min hero film", "Vertical reel cut", "Licensed music", "4K + drone"], avatar: av(33) },
  { id: "p4", name: "Sarah Whitfield", role: "Conveyancer & solicitor", category: "solicitor", city: "NSW", rating: 4.9, reviews: 312, fromPrice: 99000,
    blurb: "Fixed-fee conveyancing for vendors. End-to-end from contract to settlement.",
    bullets: ["Contract of sale", "Section 32 / 66W", "Settlement attendance", "PEXA-enabled"], avatar: av(45) },
  { id: "p5", name: "Patel Legal", role: "Property law firm", category: "solicitor", city: "VIC", rating: 4.8, reviews: 220, fromPrice: 119000,
    blurb: "Boutique property firm. Phone access to a real solicitor, not a call centre.",
    bullets: ["Contract review", "Negotiation support", "Settlement", "Trust account"], avatar: av(15) },
  { id: "p6", name: "Cove & Co Styling", role: "Property stylist", category: "stylist", city: "Sydney", rating: 4.9, reviews: 88, fromPrice: 245000,
    blurb: "6-week furniture hire with styling. Adds 5–10% to sale price on average.",
    bullets: ["Full-home styling", "6-week hire", "Install + remove", "$2,450 from"], avatar: av(48) },
  { id: "p7", name: "Bright Stage", role: "Mini-stage package", category: "stylist", city: "Sydney", rating: 4.7, reviews: 54, fromPrice: 95000,
    blurb: "Affordable styling for studios and 1-bed apartments.",
    bullets: ["Living + bed only", "4-week hire", "From $950"], avatar: av(20) },
  { id: "p8", name: "Tom Reilly", role: "Independent valuer", category: "valuer", city: "Sydney", rating: 4.9, reviews: 67, fromPrice: 49000,
    blurb: "Certified Practising Valuer. Get an unbiased number before you list.",
    bullets: ["Sworn valuation", "Comparable sales report", "48-hour turnaround"], avatar: av(8) },
  { id: "p9", name: "Sentence & Sell", role: "Listing copywriter", category: "copywriter", city: "Remote", rating: 5.0, reviews: 132, fromPrice: 14900,
    blurb: "Headlines that hook, descriptions that convert. Used by 1,200+ private vendors.",
    bullets: ["Hero headline + 500 words", "2 revisions", "24h turnaround"], avatar: av(36) },
  { id: "p10", name: "Mike Donovan", role: "Licensed auctioneer", category: "auctioneer", city: "Sydney", rating: 4.8, reviews: 28, fromPrice: 79000,
    blurb: "Run an auction on your front lawn — without an agent attached.",
    bullets: ["Auctioneer-on-the-day", "Coaching call", "Bidder registration setup"], avatar: av(11) },
  { id: "p11", name: "InspectRight", role: "Building & pest inspector", category: "inspector", city: "Sydney", rating: 4.9, reviews: 410, fromPrice: 39900,
    blurb: "Pre-listing inspection reports. Buyers move faster when you have one.",
    bullets: ["Building report", "Pest report", "Same-day digital PDF"], avatar: av(53) },
];
