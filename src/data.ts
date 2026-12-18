import heroImg from "./assets/img/hero.jpg";
import counterImg from "./assets/img/counter.jpg";
import signageImg from "./assets/img/signage.jpg";
import ledImg from "./assets/img/led.jpg";
import statueImg from "./assets/img/statue.jpg";
import crockeryImg from "./assets/img/crockery.jpg";
import chaiMacroImg from "./assets/img/chai-macro.jpg";
import coldImg from "./assets/img/cold-beverages.jpg";
import outletImg from "./assets/img/outlet.jpg";
import steamImg from "./assets/img/steam.jpg";

export const IMG = {
  hero: heroImg,
  counter: counterImg,
  signage: signageImg,
  led: ledImg,
  statue: statueImg,
  crockery: crockeryImg,
  chaiMacro: chaiMacroImg,
  cold: coldImg,
  outlet: outletImg,
  steam: steamImg,
};

export const BRAND = {
  name: "Keshar Amruttulya",
  wordMark: "केशर",
  wordSub: "अमृततुल्य गुड की चाय",
  tagline: "Tea that inspires growth, values that build trust.",
  hindiLine: "केशर का स्वाद खास... अपनेपन का अहसास !",
  heroKicker: "भारत की मशहूर गुड की चाय",
  outlets: "512+",
  states: "12+",
  investment: "₹2,55,000",
  gst: "+ GST",
  phones: [
    { label: "+91 9016100100", tel: "+919016100100" },
    { label: "+91 9040052005", tel: "+919040052005" },
  ],
  whatsapp: "919016100100",
  instagram: "https://www.instagram.com/keshar_amruttulya_rondal/",
};

export const waLink = (text: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;

/** The 14 numbered sections of the page — also the left index rail. */
export const SECTIONS = [
  { id: "home", n: "01", label: "Hero" },
  { id: "about", n: "02", label: "About Brand" },
  { id: "stats", n: "03", label: "Brand Statistics" },
  { id: "menu", n: "04", label: "Products & Menu" },
  { id: "why", n: "05", label: "Why Keshar" },
  { id: "investment", n: "06", label: "Franchise Investment" },
  { id: "package", n: "07", label: "Franchise Package" },
  { id: "kitchen", n: "08", label: "Kitchen & Crockery" },
  { id: "process", n: "09", label: "Booking Process" },
  { id: "requirements", n: "10", label: "Requirements" },
  { id: "gallery", n: "11", label: "Gallery" },
  { id: "faq", n: "12", label: "FAQ" },
  { id: "enquiry", n: "13", label: "Enquiry Form" },
  { id: "contact", n: "14", label: "Footer" },
] as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "menu", label: "Menu" },
  { id: "investment", label: "Investment" },
  { id: "package", label: "Package" },
  { id: "gallery", label: "Gallery" },
  { id: "faq", label: "FAQ" },
];

/* ------------------------------------------------------------------ */
/* 03 — statistics (only figures confirmed by the brand)               */
/* ------------------------------------------------------------------ */
export type Stat = { value: string; prefix?: string; label: string; note: string };

export const STATS: Stat[] = [
  { value: "512+", label: "Outlets", note: "Confirmed franchise network" },
  { value: "12+", label: "States", note: "Geographical presence" },
  { value: "2,55,000", prefix: "₹", label: "Investment", note: "Plus GST, per outlet" },
  { value: "09", label: "Menu items", note: "Chai, coffee & coolers" },
];

/* ------------------------------------------------------------------ */
/* 04 — products                                                       */
/* ------------------------------------------------------------------ */
export type Product = {
  name: string;
  price: number;
  cat: string;
  desc: string;
  shape: "teacup" | "mug" | "tall" | "frost";
  accent: string;
  garnish?: "lemon" | "ice" | "foam" | "spice" | "none";
};

export const PRODUCTS: Product[] = [
  { name: "Gud Ki Chai", price: 10, cat: "Signature", desc: "Our signature jaggery tea, brewed to the brand recipe.", shape: "teacup", accent: "#C98B24", garnish: "spice" },
  { name: "Masala Chai", price: 10, cat: "Hot tea", desc: "Whole spices simmered with milk and tea leaves.", shape: "teacup", accent: "#B5741F", garnish: "spice" },
  { name: "Lemon Tea", price: 15, cat: "Hot tea", desc: "Light black tea lifted with fresh lemon.", shape: "mug", accent: "#E6A817", garnish: "lemon" },
  { name: "Black Tea", price: 10, cat: "Hot tea", desc: "Strong, clear and served without milk.", shape: "teacup", accent: "#8A5A22", garnish: "none" },
  { name: "Hot Coffee", price: 20, cat: "Coffee", desc: "Hot milk coffee served in the branded cup.", shape: "mug", accent: "#7A4A1E", garnish: "foam" },
  { name: "Black Coffee", price: 15, cat: "Coffee", desc: "Short, strong and unsweetened.", shape: "mug", accent: "#4E2F16", garnish: "none" },
  { name: "Lemon Iced Tea", price: 30, cat: "Coolers", desc: "Chilled tea, lemon and ice over a tall glass.", shape: "tall", accent: "#E6A817", garnish: "ice" },
  { name: "Lassi", price: 30, cat: "Coolers", desc: "Thick, sweet and served cold.", shape: "frost", accent: "#F0DCB0", garnish: "foam" },
  { name: "Cold Coffee", price: 40, cat: "Coolers", desc: "Blended cold coffee with a frothy top.", shape: "frost", accent: "#6B4222", garnish: "foam" },
];

/* ------------------------------------------------------------------ */
/* 05 — why choose                                                     */
/* ------------------------------------------------------------------ */
export const WHY = [
  {
    n: "01",
    title: "A network that is already visible",
    body: "512+ outlets across 12+ states give the brand a presence a new outlet can open under, rather than from zero.",
  },
  {
    n: "02",
    title: "A product people already ask for",
    body: "Gud ki chai is a familiar, everyday drink. The menu covers hot chai, coffee and cold coolers from ₹10 to ₹40.",
  },
  {
    n: "03",
    title: "One package, not a shopping list",
    body: "Counter, burner, basin, table, trays, signage, LED display, prints and the brand statue arrive as one defined package.",
  },
  {
    n: "04",
    title: "Setup and launch support",
    body: "Documentation, location review, outlet setup, training and launch are walked through as a seven-step booking process.",
  },
  {
    n: "05",
    title: "A consistent brand identity",
    body: "Standard menu card, tea benefits print, frame set and acrylic signage keep every outlet reading the same way.",
  },
];

/* ------------------------------------------------------------------ */
/* 07 — complete franchise package                                     */
/* ------------------------------------------------------------------ */
export type PkgItem = {
  code: string;
  title: string;
  detail: string;
  art: string;
  img?: string;
};

export const PACKAGE: PkgItem[] = [
  { code: "P-01", title: "8-foot service counter", detail: "Main working counter for preparation and service.", art: "counter", img: IMG.counter },
  { code: "P-02", title: "Single-burner gas range", detail: "Dedicated burner for continuous chai brewing.", art: "burner" },
  { code: "P-03", title: "Single wash basin", detail: "Hand-wash basin for outlet hygiene.", art: "basin" },
  { code: "P-04", title: "1.5 × 1.5 table", detail: "Prep and storage table beside the counter.", art: "table" },
  { code: "P-05", title: "Four serving trays", detail: "Trays for table and takeaway service.", art: "trays" },
  { code: "P-06", title: "4 × 8 LED acrylic board", detail: "Illuminated brand board for the shopfront.", art: "acrylic", img: IMG.signage },
  { code: "P-07", title: "Scrolling LED display", detail: "Moving message display for offers and menu.", art: "led", img: IMG.led },
  { code: "P-08", title: "Menu card", detail: "Printed menu card with the standard price list.", art: "menu" },
  { code: "P-09", title: "Tea benefits print", detail: "Printed collateral on the benefits of tea.", art: "print" },
  { code: "P-10", title: "Six-piece frame set", detail: "Branded frame set for the outlet wall.", art: "frames" },
  { code: "P-11", title: "Keshar brand statue", detail: "Brand mascot statue for the counter.", art: "statue", img: IMG.statue },
];

/* ------------------------------------------------------------------ */
/* 08 — kitchen and crockery material                                  */
/* ------------------------------------------------------------------ */
export const KITCHEN = [
  { qty: "Set", item: "Brass pots", note: "Traditional brass vessels for boiling" },
  { qty: "2", item: "Milk pans", note: "For milk and decoction" },
  { qty: "2", item: "Thermoses", note: "Heat retention for service" },
  { qty: "24", item: "Printed ceramic cups", note: "Branded cup and saucer set" },
  { qty: "1", item: "Electronic stove", note: "Secondary heating point" },
  { qty: "Set", item: "Measuring equipment", note: "Consistent recipe measures" },
  { qty: "1", item: "Gas lighter", note: "Ignition for the burner" },
  { qty: "1", item: "Tongs", note: "Handling hot vessels" },
  { qty: "1", item: "Ladle", note: "Serving and portioning" },
  { qty: "+", item: "Other supplied package items", note: "As listed in your franchise agreement" },
];

/* ------------------------------------------------------------------ */
/* 09 — booking process                                                */
/* ------------------------------------------------------------------ */
export const STEPS = [
  { n: "1", title: "Submit Enquiry", body: "Fill the enquiry form below or send your details on WhatsApp." },
  { n: "2", title: "Initial Discussion", body: "A call with the franchise team to answer your questions." },
  { n: "3", title: "Documentation", body: "Share the documents required to open your outlet." },
  { n: "4", title: "Location Review", body: "Your shortlisted site is reviewed for suitability." },
  { n: "5", title: "Agreement and Payment", body: "Franchise agreement is signed and payment is completed." },
  { n: "6", title: "Outlet Setup", body: "Counter, equipment, signage and branding are installed." },
  { n: "7", title: "Training and Launch", body: "Recipe and service training, then your outlet opens." },
];

/* ------------------------------------------------------------------ */
/* 10 — requirements                                                   */
/* ------------------------------------------------------------------ */
export const REQUIREMENTS = [
  {
    title: "Location",
    items: [
      "A shopfront with good pedestrian and roadside visibility",
      "Ground-floor retail space in a market, high street or busy lane",
      "Space for the 8-foot service counter and customer service",
    ],
  },
  {
    title: "Space & facilities",
    items: [
      "Room for the 1.5 × 1.5 prep table and storage",
      "Water connection for the single wash basin",
      "Power supply for the electronic stove and LED signage",
      "Gas arrangement for the single-burner range",
    ],
  },
  {
    title: "Eligibility",
    items: [
      "Ability to complete documentation and sign the franchise agreement",
      "Ability to arrange the investment of ₹2,55,000 + GST",
      "Availability for the training and launch schedule",
      "Commitment to the brand recipe, menu and identity",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 11 — gallery                                                        */
/* ------------------------------------------------------------------ */
export const GALLERY = [
  { src: IMG.outlet, caption: "Outlet storefront at dusk", tag: "Storefront", wide: true },
  { src: IMG.counter, caption: "8-foot service counter", tag: "Equipment" },
  { src: IMG.crockery, caption: "Brass pots, thermoses & cups", tag: "Kitchen" },
  { src: IMG.signage, caption: "Illuminated acrylic signage", tag: "Branding" },
  { src: IMG.statue, caption: "Keshar brand statue", tag: "Package" },
  { src: IMG.led, caption: "Scrolling LED display", tag: "Branding" },
  { src: IMG.chaiMacro, caption: "Gud ki chai, served", tag: "Product", wide: true },
  { src: IMG.cold, caption: "Coolers on the menu", tag: "Product" },
];

/* ------------------------------------------------------------------ */
/* 12 — FAQ                                                            */
/* ------------------------------------------------------------------ */
export const FAQS = [
  {
    q: "What is the franchise investment for Keshar Amruttulya?",
    a: "The franchise investment is ₹2,55,000 + GST per outlet. This covers the complete franchise package listed on this page. Final commercial terms are confirmed in the franchise agreement.",
  },
  {
    q: "What is included in the franchise package?",
    a: "An 8-foot service counter, single-burner gas range, single wash basin, 1.5 × 1.5 table, four serving trays, 4 × 8 LED acrylic board, scrolling LED display, menu card, tea benefits print, six-piece frame set and the Keshar brand statue — plus the kitchen and crockery material listed in section 08.",
  },
  {
    q: "How do I apply for a franchise?",
    a: "Submit the enquiry form with your name, mobile number, city and state, or send the same details directly on WhatsApp. Our franchise team then calls you for an initial discussion.",
  },
  {
    q: "Is training provided before launch?",
    a: "Yes. Training and launch is the final step of the booking process, after outlet setup. It covers the brand recipe, preparation and service standards.",
  },
  {
    q: "How is my location finalised?",
    a: "Location review is step 4. You shortlist a site, share it with the team, and it is reviewed for suitability before the agreement is signed.",
  },
  {
    q: "Do I need to buy the equipment separately?",
    a: "No. The counter, burner, basin, table and trays are part of the package, and the kitchen and crockery material is supplied with it as listed in section 08.",
  },
  {
    q: "What support do I get after the agreement?",
    a: "Documentation, location review, agreement and payment, outlet setup, training and launch — the seven steps shown in section 09 — plus the standard brand materials for your outlet.",
  },
];
