export type Product = {
  id: string;
  name: string;
  category: string;
  audience: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  image: string;
  flipkartUrl: string;
  shortDescription: string;
  highlights: string[];
  isDeal: boolean;
  published: boolean;
};

export const products: Product[] = [
  {
    id: "women-printed-rayon-kurti-001",
    name: "Printed Rayon Kurti",
    category: "Dresses",
    audience: "Women",
    price: 499,
    originalPrice: 1499,
    discount: 67,
    rating: 4.3,
    reviewCount: 12000,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85",
    flipkartUrl: "https://fktr.in/AHsuh1m",
    shortDescription: "A relaxed printed rayon kurti for everyday styling and easy layering.",
    highlights: ["Soft rayon feel", "Everyday silhouette", "Multiple size options"],
    isDeal: true,
    published: true,
  },
  {
    id: "women-cream-knit-top-002",
    name: "Cream Knit Top",
    category: "Tops",
    audience: "Women",
    price: 599,
    originalPrice: 1999,
    discount: 70,
    rating: 4.4,
    reviewCount: 8000,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
    flipkartUrl: "https://fktr.in/gXV7R50",
    shortDescription: "A clean cream knit top that works with denim, trousers, and layered looks.",
    highlights: ["Soft knit texture", "Easy neutral shade", "Day-to-night styling"],
    isDeal: true,
    published: true,
  },
  {
    id: "women-retro-sneakers-003",
    name: "Women’s Retro Street Sneakers",
    category: "Footwear",
    audience: "Women",
    price: 899,
    originalPrice: 2499,
    discount: 64,
    rating: 4.5,
    reviewCount: 6400,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    flipkartUrl: "https://fktr.in/xrWn3B9",
    shortDescription: "Everyday women’s sneakers with a low-profile shape for casual streetwear outfits.",
    highlights: ["Cushioned footbed", "Low-profile design", "Casual everyday wear"],
    isDeal: true,
    published: true,
  },
  {
    id: "women-square-sunglasses-004",
    name: "Square Frame Sunglasses",
    category: "Sunglasses",
    audience: "Women",
    price: 399,
    originalPrice: 1199,
    discount: 67,
    rating: 4.4,
    reviewCount: 12458,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
    flipkartUrl: "https://fktr.in/6f3yG27",
    shortDescription: "Statement square frames with a lightweight look for sunny days.",
    highlights: ["UV protection claim on listing", "Lightweight frame", "Statement square shape"],
    isDeal: true,
    published: true,
  },
  {
    id: "women-mini-crossbody-bag-005",
    name: "Mini Crossbody Bag",
    category: "Bags",
    audience: "Women",
    price: 349,
    originalPrice: 999,
    discount: 65,
    rating: 4.2,
    reviewCount: 6000,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    flipkartUrl: "https://fktr.in/ssz87Xi",
    shortDescription: "A compact crossbody bag for daily essentials and quick outings.",
    highlights: ["Compact storage", "Adjustable strap", "Easy casual styling"],
    isDeal: true,
    published: true,
  },
  {
    id: "women-matte-lipstick-006",
    name: "Matte Lip Color",
    category: "Makeup",
    audience: "Women",
    price: 299,
    originalPrice: 749,
    discount: 60,
    rating: 4.4,
    reviewCount: 8000,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    flipkartUrl: "https://fktr.in/Uurkt9U",
    shortDescription: "A richly pigmented matte lip color for an easy everyday beauty look.",
    highlights: ["Matte finish", "Portable format", "Everyday shade family"],
    isDeal: true,
    published: true,
  },
  {
    id: "women-relaxed-hoodie-007",
    name: "Women’s Relaxed Hoodie",
    category: "Hoodies",
    audience: "Women",
    price: 699,
    originalPrice: 1899,
    discount: 63,
    rating: 4.4,
    reviewCount: 5900,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85",
    flipkartUrl: "https://fktr.in/nvPsi9e",
    shortDescription: "A relaxed hoodie for cool evenings, travel days, and casual layering.",
    highlights: ["Relaxed fit", "Layer-friendly weight", "Soft casual styling"],
    isDeal: true,
    published: true,
  },
  {
    id: "women-high-rise-denim-008",
    name: "High-Rise Straight Denim",
    category: "Jeans",
    audience: "Women",
    price: 799,
    originalPrice: 1999,
    discount: 60,
    rating: 4.5,
    reviewCount: 7000,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85",
    flipkartUrl: "https://fktr.in/134J7LO",
    shortDescription: "Straight-fit denim with a clean high-rise shape for daily outfits.",
    highlights: ["High-rise waist", "Straight silhouette", "Easy everyday pairing"],
    isDeal: true,
    published: true,
  },
];

export const categories = [
  "All", "Dresses", "Tops", "Jeans", "Hoodies", "Sweatshirts", "Co-ords", "Sunglasses", "Watches", "Hair Care", "Cosmetics", "Beauty", "Footwear", "Bags", "Accessories", "Skincare", "Fragrances", "Makeup"
];

export const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;
export const formatReviews = (value: number) => value >= 1000 ? `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k` : `${value}`;
