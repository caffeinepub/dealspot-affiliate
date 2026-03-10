export interface ProductItem {
  name: string;
  image: string;
  description: string;
  rating: number;
  affiliateLink: string;
  category: string;
  price: string;
}

export const products: ProductItem[] = [
  {
    name: "Sony WH-1000XM5 Headphones",
    image: "/assets/generated/product-headphones.dim_600x500.jpg",
    description:
      "Industry-leading noise cancellation with 30-hour battery life and crystal-clear hands-free calling.",
    rating: 4.8,
    affiliateLink: "https://www.amazon.com/s?k=sony+wh1000xm5",
    category: "electronics",
    price: "$279.99",
  },
  {
    name: "Apple AirPods Pro (2nd Gen)",
    image: "/assets/generated/product-airpods.dim_600x500.jpg",
    description:
      "Up to 2x more Active Noise Cancellation with Adaptive Transparency and Personalized Spatial Audio.",
    rating: 4.7,
    affiliateLink: "https://www.amazon.com/s?k=airpods+pro+2nd+gen",
    category: "electronics",
    price: "$189.00",
  },
  {
    name: "Kindle Paperwhite (16 GB)",
    image: "/assets/generated/product-kindle.dim_600x500.jpg",
    description:
      "The thinnest, lightest Kindle Paperwhite ever with a glare-free display and weeks of battery life.",
    rating: 4.6,
    affiliateLink: "https://www.amazon.com/s?k=kindle+paperwhite",
    category: "electronics",
    price: "$139.99",
  },
  {
    name: "Ninja DZ201 Air Fryer",
    image: "/assets/generated/product-airfryer.dim_600x500.jpg",
    description:
      "Dual-zone 8-quart air fryer lets you cook 2 foods 2 ways at the same time — perfectly every time.",
    rating: 4.7,
    affiliateLink: "https://www.amazon.com/s?k=ninja+dual+air+fryer",
    category: "kitchen",
    price: "$149.95",
  },
  {
    name: "YETI Rambler 30oz Tumbler",
    image: "/assets/generated/product-tumbler.dim_600x500.jpg",
    description:
      "Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 8 hours. Built for life.",
    rating: 4.9,
    affiliateLink: "https://www.amazon.com/s?k=yeti+rambler+tumbler",
    category: "lifestyle",
    price: "$38.00",
  },
  {
    name: "Levi's 501 Original Jeans",
    image: "/assets/generated/product-jeans.dim_600x500.jpg",
    description:
      "The original button fly jean since 1873. A timeless straight-leg fit in authentic indigo denim.",
    rating: 4.5,
    affiliateLink: "https://www.amazon.com/s?k=levis+501+jeans",
    category: "fashion",
    price: "$69.50",
  },
  {
    name: "Samsung Galaxy Watch 6",
    image: "/assets/generated/product-smartwatch.dim_600x500.jpg",
    description:
      "Advanced health monitoring with BioActive Sensor, sleep coaching, and 40-hour battery life.",
    rating: 4.6,
    affiliateLink: "https://www.amazon.com/s?k=samsung+galaxy+watch+6",
    category: "featured",
    price: "$229.99",
  },
  {
    name: "Instant Pot Duo 7-in-1",
    image: "/assets/generated/product-instantpot.dim_600x500.jpg",
    description:
      "7 appliances in one: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, and more.",
    rating: 4.8,
    affiliateLink: "https://www.amazon.com/s?k=instant+pot+duo",
    category: "featured",
    price: "$79.95",
  },
  {
    name: "Dyson V15 Detect Vacuum",
    image: "/assets/generated/product-vacuum.dim_600x500.jpg",
    description:
      "Laser reveals microscopic dust, and an acoustic sensor counts and sizes particles for a deep clean.",
    rating: 4.7,
    affiliateLink: "https://www.amazon.com/s?k=dyson+v15+detect",
    category: "featured",
    price: "$649.99",
  },
];
