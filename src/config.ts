export const BRAND = {
  name: "20 / 80 prints",
  tagline: "Simple, fast 3D printing"
};

// ===== Contact Info (from your screenshot) =====
export const CONTACT = {
  email: "Tanakorn.a@cuinda.com",
  phoneDisplay: "088-143-6777",
  phoneRaw: "0881436777",
  location: "Bangkok, Thailand"
};

// LINE
export const LINE_ADD_NUMBER = "0881436777";
// Common “add by phone” link format. If you have an official LINE OA / link, replace this.
export const LINE_CONTACT_URL = `https://line.me/R/ti/p/~${LINE_ADD_NUMBER}`;

// ===== Rates =====
export const RATES = {
  plaThbPerMinute: 4
};

// Steps (from screenshot)
export const ORDER_STEPS = [
  "send us your files",
  "we estimate price",
  "payment",
  "printing"
];

// ===== Modular Content =====
export type ProductStatus = "available" | "comingSoon";

export type Product = {
  id: string;
  name: string;
  price: string;
  specs: string[];
  imageSrc: string;
  status: ProductStatus;
};

// Products (all PLA)
export const PRODUCTS: Product[] = [
  {
    id: "toothpaste-squeezer",
    name: "Toothpaste Squeezer",
    price: "฿50",
    specs: ["PLA", "Simple daily-use tool", "Color: ask us"],
    imageSrc: "/images/product1.jpg",
    status: "available"
  },
  {
    id: "fruit-washer-bowl",
    name: "Fruit Washer Bowl",
    price: "฿190",
    specs: ["PLA", "Kitchen accessory", "Color: ask us"],
    imageSrc: "/images/product2.jpg",
    status: "available"
  },
  {
    id: "coming-soon",
    name: "Coming Soon",
    price: "—",
    specs: ["More PLA products soon"],
    imageSrc: "/images/product3.jpg",
    status: "comingSoon"
  }
];

// Example prints gallery (placeholders)
export type GalleryItem = { src: string; alt: string };
export const EXAMPLE_PRINTS: GalleryItem[] = [
  { src: "/images/print1.jpg", alt: "Example print 1" },
  { src: "/images/print2.jpg", alt: "Example print 2" },
  { src: "/images/print3.jpg", alt: "Example print 3" }
];

// Filaments/colors list (PLA only for now; keep structure so you can add later)
export const FILAMENTS = [
  { material: "PLA (main)", colors: ["Ask us for available colors"] },
  { material: "Other materials", colors: ["Available on request — contact us for rates"] }
];
