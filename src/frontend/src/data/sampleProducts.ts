import type { Product } from "../backend.d";

export const sampleProducts: Product[] = [
  {
    id: BigInt(1),
    title: "Sony WH-1000XM5 Headphones",
    description:
      "Industry-leading noise cancellation with 30-hour battery life and crystal-clear hands-free calling.",
    imageUrl: "/assets/generated/product-headphones.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=sony+wh1000xm5",
    category: "electronics",
    price: "$279.99",
  },
  {
    id: BigInt(2),
    title: "Apple AirPods Pro (2nd Gen)",
    description:
      "Up to 2x more Active Noise Cancellation with Adaptive Transparency and Personalized Spatial Audio.",
    imageUrl: "/assets/generated/product-airpods.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=airpods+pro+2nd+gen",
    category: "electronics",
    price: "$189.00",
  },
  {
    id: BigInt(3),
    title: "Kindle Paperwhite (16 GB)",
    description:
      "The thinnest, lightest Kindle Paperwhite ever with a glare-free display and weeks of battery life.",
    imageUrl: "/assets/generated/product-kindle.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=kindle+paperwhite",
    category: "electronics",
    price: "$139.99",
  },
  {
    id: BigInt(4),
    title: "Ninja DZ201 Air Fryer",
    description:
      "Dual-zone 8-quart air fryer lets you cook 2 foods 2 ways at the same time — perfectly every time.",
    imageUrl: "/assets/generated/product-airfryer.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=ninja+dual+air+fryer",
    category: "kitchen",
    price: "$149.95",
  },
  {
    id: BigInt(5),
    title: "YETI Rambler 30oz Tumbler",
    description:
      "Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 8 hours. Built for life.",
    imageUrl: "/assets/generated/product-tumbler.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=yeti+rambler+tumbler",
    category: "lifestyle",
    price: "$38.00",
  },
  {
    id: BigInt(6),
    title: "Levi's 501 Original Jeans",
    description:
      "The original button fly jean since 1873. A timeless straight-leg fit in authentic indigo denim.",
    imageUrl: "/assets/generated/product-jeans.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=levis+501+jeans",
    category: "fashion",
    price: "$69.50",
  },
  {
    id: BigInt(7),
    title: "Samsung Galaxy Watch 6",
    description:
      "Advanced health monitoring with BioActive Sensor, sleep coaching, and 40-hour battery life.",
    imageUrl: "/assets/generated/product-smartwatch.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=samsung+galaxy+watch+6",
    category: "featured",
    price: "$229.99",
  },
  {
    id: BigInt(8),
    title: "Instant Pot Duo 7-in-1",
    description:
      "7 appliances in one: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, and more.",
    imageUrl: "/assets/generated/product-instantpot.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=instant+pot+duo",
    category: "featured",
    price: "$79.95",
  },
  {
    id: BigInt(9),
    title: "Dyson V15 Detect Vacuum",
    description:
      "Laser-reveals microscopic dust, and an acoustic sensor counts and sizes particles for a deep clean.",
    imageUrl: "/assets/generated/product-vacuum.dim_600x500.jpg",
    affiliateUrl: "https://www.amazon.com/s?k=dyson+v15+detect",
    category: "featured",
    price: "$649.99",
  },
];
