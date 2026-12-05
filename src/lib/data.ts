// All the text, prices and contact details shown on the site live in this file.
// To change a price, a phone number or a FAQ answer, edit it here. No other file needs to change.

// ----- Business info -----

export const site = {
  name: "রসবাড়ি",
  nameEn: "Roshbari",
  url: "https://khajur-gur.vercel.app",
  whatsapp: "8801818777856", // country code + number, no "+" (wa.me needs it like this)
  phoneDisplay: "+৮৮০ ১৮১৮-৭৭৭৮৫৬",
  phoneTel: "+8801818777856",
  email: "hakimcolor777@gmail.com",
  portfolio: "https://hakimcolorportfolio.vercel.app/",
  linkedin: "https://www.linkedin.com/in/hakimcolor/",
  instagram: "https://www.instagram.com/hakim.color/",
  delivery: {
    inside: { label: "ঢাকা সিটির ভিতরে", short: "ঢাকার ভিতরে", charge: 80, time: "১–২ দিন" },
    outside: { label: "ঢাকা সিটির বাইরে", short: "ঢাকার বাইরে", charge: 130, time: "২–৪ দিন" },
  },
};

export type DeliveryArea = keyof typeof site.delivery;

// Pre-filled first message when someone taps a WhatsApp button.
export const whatsappGreeting = {
  question: "আসসালামু আলাইকুম, খেজুর গুড় সম্পর্কে জানতে চাই।",
  order: "আসসালামু আলাইকুম, খেজুর গুড় অর্ডার করতে চাই।",
};

// ----- Small helpers -----

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** 2026 -> "২০২৬" */
export function toBanglaDigits(value: number | string) {
  return String(value).replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)]);
}

/** 1350 -> "৳১,৩৫০" */
export function formatTaka(amount: number) {
  const withCommas = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "৳" + toBanglaDigits(withCommas);
}

// ----- Navigation (header menu and footer links) -----

export const navLinks = [
  { href: "#products", label: "পণ্য" },
  { href: "#story", label: "আমাদের গল্প" },
  { href: "#process", label: "তৈরি প্রক্রিয়া" },
  { href: "#guide", label: "খাঁটি গুড় চেনার উপায়" },
  { href: "#faq", label: "প্রশ্নোত্তর" },
];

// ----- Products -----
// Every product has three sizes. oldPrice is optional; when set, it shows crossed out next to the price.

export type ProductSize = {
  weight: string;
  price: number;
  oldPrice?: number;
};

export type Product = {
  id: string;
  name: string;
  nameEn: string;
  badge?: string;
  description: string;
  image: string;
  sizes: ProductSize[];
};

export const products: Product[] = [
  {
    id: "patali",
    name: "খেজুর পাটালি গুড়",
    nameEn: "Date Palm Patali",
    badge: "সবচেয়ে বেশি বিক্রি",
    description: "মাটির ছাঁচে জমানো নরম, দানাদার পাটালি। পিঠা, পায়েস আর চায়ের জন্য।",
    image: "/images/patali.jpg",
    sizes: [
      { weight: "৫০০ গ্রাম", price: 380, oldPrice: 420 },
      { weight: "১ কেজি", price: 700, oldPrice: 800 },
      { weight: "২ কেজি", price: 1350, oldPrice: 1600 },
    ],
  },
  {
    id: "jhola",
    name: "নলেন ঝোলা গুড়",
    nameEn: "Liquid Nolen Gur",
    description: "ঘন তরল গুড়, নলেনের ঘ্রাণসহ। গরম রুটি, মুড়ি বা দই-চিড়ার সাথে খান।",
    image: "/images/jhola.jpg",
    sizes: [
      { weight: "৫০০ গ্রাম", price: 350, oldPrice: 400 },
      { weight: "১ কেজি", price: 650, oldPrice: 750 },
      { weight: "২ কেজি", price: 1250, oldPrice: 1450 },
    ],
  },
  {
    id: "nolen",
    name: "স্পেশাল নলেন পাটালি",
    nameEn: "Premium Nolen Patali",
    badge: "প্রথম কাটের রস",
    description: "মৌসুমের প্রথম কাটের রস থেকে, তাই রং হালকা আর স্বাদ নরম। পরিমাণে কম হয়।",
    image: "/images/nolen.png",
    sizes: [
      { weight: "৫০০ গ্রাম", price: 450, oldPrice: 520 },
      { weight: "১ কেজি", price: 850, oldPrice: 980 },
      { weight: "২ কেজি", price: 1650, oldPrice: 1900 },
    ],
  },
  {
    id: "box",
    name: "খেজুর গুড় (বক্স)",
    nameEn: "Boxed Date Jaggery",
    description: "অ্যালুমিনিয়াম ট্রেতে জমানো গুড়, ছুরি দিয়ে কেটে নেওয়া যায়। বড় পরিবারের জন্য।",
    image: "/images/trays.png",
    sizes: [
      { weight: "৫০০ গ্রাম", price: 360, oldPrice: 400 },
      { weight: "১ কেজি", price: 680, oldPrice: 780 },
      { weight: "২ কেজি", price: 1300, oldPrice: 1500 },
    ],
  },
];

export function findProduct(id: string) {
  const product = products.find((p) => p.id === id);
  if (!product) throw new Error(`Unknown product id: ${id}`);
  return product;
}

// ----- "How it's made" section -----

export const processSteps = [
  {
    image: "/images/pot-tree.jpg",
    time: "বিকেল",
    title: "গাছ চাঁছা ও হাঁড়ি বাঁধা",
    text: "অভিজ্ঞ গাছি খেজুর গাছের মাথা যত্নে চেঁছে বাঁশের নল বসান, নিচে বাঁধেন পরিষ্কার মাটির হাঁড়ি।",
  },
  {
    image: "/images/rosh.png",
    time: "ভোর ৫টা",
    title: "টাটকা রস সংগ্রহ",
    text: "সারারাত ফোঁটায় ফোঁটায় জমা রস সূর্য ওঠার আগেই নামানো হয়। দেরি হলে রস টকে যায়।",
  },
  {
    image: "/images/boiling.jpg",
    time: "সকাল",
    title: "ধীর আঁচে জ্বাল",
    text: "বড় তাওয়ায় ঘণ্টার পর ঘণ্টা জ্বাল দেওয়া হয়। কোনো চিনি, হাইড্রোজ বা রং নয়।",
  },
  {
    image: "/images/pots.jpg",
    time: "দুপুর",
    title: "ঝোলা ও পাটালি তৈরি",
    text: "ঘন গুড়ের একাংশ ঝোলা হিসেবে হাঁড়িতে, বাকিটা ছাঁচে ঢেলে জমানো হয় পাটালি।",
  },
];

// ----- Buyer's guide: how to spot pure gur -----

export const purityTips = [
  {
    title: "রং দেখুন",
    text: "খাঁটি খেজুর গুড় হালকা থেকে গাঢ় বাদামি হয়। অস্বাভাবিক উজ্জ্বল সোনালি বা হলুদ রং মানেই হাইড্রোজ মেশানো হতে পারে।",
  },
  {
    title: "ঘ্রাণ নিন",
    text: "খাঁটি গুড়ে খেজুর রসের মিষ্টি, ধোঁয়াটে নলেন ঘ্রাণ থাকে। ঘ্রাণ না থাকলে বা ঝাঁঝালো হলে সতর্ক হোন।",
  },
  {
    title: "স্বাদ নিন",
    text: "খাঁটি গুড় মুখে ধীরে গলে, মিষ্টির সাথে হালকা নোনতা ভাব থাকে। শুধু কড়া মিষ্টি লাগলে চিনি মেশানো থাকতে পারে।",
  },
  {
    title: "পানিতে পরীক্ষা",
    text: "এক টুকরো গুড় পানিতে দিন। খাঁটি গুড় পুরোপুরি গলে যায়; তলায় দানা বা ময়লা জমলে ভেজাল।",
  },
  {
    title: "হাতে ভেঙে দেখুন",
    text: "খাঁটি পাটালি নরম ও দানাদার, সহজে ভাঙে। খুব শক্ত ও চকচকে হলে চিনি মেশানো থাকতে পারে।",
  },
];

// ----- Health benefits -----

export const benefits = [
  { title: "প্রাকৃতিক শক্তি", text: "প্রাকৃতিক শর্করা শরীরে দ্রুত এনার্জি দেয়।" },
  { title: "আয়রনে সমৃদ্ধ", text: "রক্তস্বল্পতা দূর করতে সহায়ক।" },
  { title: "হজমে সহায়ক", text: "খাবারের পর এক টুকরো গুড় হজম সহজ করে।" },
  { title: "খনিজে ভরপুর", text: "পটাশিয়াম, ম্যাগনেসিয়াম ও ক্যালসিয়াম আছে।" },
  { title: "শীতে উষ্ণতা", text: "শরীরকে ভেতর থেকে উষ্ণ রাখতে সাহায্য করে।" },
  { title: "চিনির ভালো বিকল্প", text: "পরিশোধিত চিনির চেয়ে অনেক বেশি পুষ্টিকর।" },
];

// ----- Recipe card -----

export const recipe = {
  title: "নলেন গুড়ের পায়েস",
  time: "৪৫ মিনিট",
  serves: "৪–৫ জন",
  image: "/images/jhola.jpg",
  ingredients: [
    "দুধ: ১ লিটার",
    "চিনিগুঁড়া / কালিজিরা চাল: ১/৪ কাপ",
    "নলেন ঝোলা বা পাটালি গুড়: ১৫০ গ্রাম",
    "এলাচ: ২টি, তেজপাতা: ১টি",
    "কাজু ও কিশমিশ: পছন্দমতো",
  ],
  steps: [
    "চাল ধুয়ে ৩০ মিনিট ভিজিয়ে পানি ঝরিয়ে নিন।",
    "দুধে এলাচ-তেজপাতা দিয়ে জ্বাল দিন, অর্ধেক ঘন হলে চাল দিন।",
    "চাল সেদ্ধ হয়ে ঘন হলে চুলা বন্ধ করে ২–৩ মিনিট ঠান্ডা হতে দিন।",
    "এবার গুড় মিশিয়ে নাড়ুন (গরম দুধে গুড় দিলে দুধ ফেটে যেতে পারে)।",
    "কাজু-কিশমিশ ছড়িয়ে গরম বা ঠান্ডা পরিবেশন করুন।",
  ],
};

// ----- Photo gallery -----

export const gallery = [
  { src: "/images/pot-tree.jpg", alt: "কুয়াশা ভোরে খেজুর গাছে রসের হাঁড়ি" },
  { src: "/images/grove.jpg", alt: "খেজুর বাগান" },
  { src: "/images/patali.jpg", alt: "খেজুর পাতার উপর পাটালি গুড়" },
  { src: "/images/rosh.png", alt: "মাটির বাটিতে টাটকা খেজুর রস" },
  { src: "/images/boiling.jpg", alt: "তাওয়ায় রস জ্বাল দেওয়া হচ্ছে" },
  { src: "/images/pots.jpg", alt: "মাটির হাঁড়িতে নতুন গুড়" },
  { src: "/images/nolen.png", alt: "স্পেশাল নলেন পাটালি" },
  { src: "/images/trays.png", alt: "বক্সে গুড় জমানো হচ্ছে" },
];

// ----- FAQ -----

const { inside, outside } = site.delivery;

export const faqs = [
  {
    question: "গুড় কি সত্যিই ১০০% খাঁটি?",
    answer:
      "হ্যাঁ। আমাদের গুড়ে কোনো চিনি, হাইড্রোজ, রং বা প্রিজারভেটিভ মেশানো হয় না। গাছিরা নিজ হাতে রস সংগ্রহ করে ধীর আঁচে জ্বাল দিয়ে গুড় তৈরি করেন।",
  },
  {
    question: "কীভাবে অর্ডার করবো?",
    answer:
      "পণ্য ও সাইজ বেছে অর্ডার ফর্মে নাম, ফোন ও ঠিকানা দিন। “অর্ডার কনফার্ম করুন” চাপলে অর্ডারটি হোয়াটসঅ্যাপে আমাদের কাছে চলে আসবে, আমরা কল করে নিশ্চিত করবো।",
  },
  {
    question: "ডেলিভারি চার্জ ও সময় কত?",
    // built from site.delivery so the numbers never go out of date
    answer: `${inside.label} ${toBanglaDigits(inside.charge)} টাকা (${inside.time}), ${outside.short} ${toBanglaDigits(outside.charge)} টাকা (${outside.time})। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।`,
  },
  {
    question: "গুড় কীভাবে সংরক্ষণ করবো?",
    answer:
      "পাটালি গুড় শুকনো, বায়ুরোধী পাত্রে ঠান্ডা জায়গায় রাখলে ২–৩ মাস ভালো থাকে। ঝোলা গুড় ফ্রিজে রাখলে ৩–৪ মাস পর্যন্ত ভালো থাকে। ভেজা চামচ ব্যবহার করবেন না।",
  },
  {
    question: "গুড়ের রং আলাদা কেন হয়?",
    answer:
      "রসের মান, গাছ ও জ্বালের সময়ের ওপর রং নির্ভর করে। তাই প্রতিটি ব্যাচের রং সামান্য আলাদা হতে পারে। প্রাকৃতিক গুড়ে এটা স্বাভাবিক।",
  },
  {
    question: "পণ্য পছন্দ না হলে কী হবে?",
    answer: "ডেলিভারির সময় পণ্য দেখে নিতে পারবেন। কোনো সমস্যা থাকলে সাথে সাথে ফেরত দিতে পারবেন।",
  },
];
