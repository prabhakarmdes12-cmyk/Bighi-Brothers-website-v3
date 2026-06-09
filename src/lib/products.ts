import { Product } from "./types";

export const products: Product[] = [
  {
    id: "marigold-mountain-soap",
    name: "Marigold Mountain Soap",
    category: "Soaps",
    price: 299,
    description:
      "A gentle, everyday cleanser made with marigold — known for its calming and restorative properties. Designed for skin that prefers consistency over intensity.",
    tagline: "For skin that needs calm, not correction.",
    benefits: [
      "Gently cleanses without drying",
      "Helps reduce irritation",
      "Supports natural skin healing",
    ],
    ingredients: "Marigold, nourishing oils, botanical extracts",
    ritual: "Use morning and evening. Let the lather sit briefly before rinsing.",
    image:
      "https://images.unsplash.com/photo-1607006402298-270740640040?w=800&q=80",
    isFeatured: true,
  },
  {
    id: "rose-clay-soap",
    name: "Rose Clay Soap",
    category: "Soaps",
    price: 299,
    description:
      "A refining cleanser with rose clay that draws out impurities while maintaining your skin's natural moisture balance.",
    tagline: "For gentle detox and balance.",
    benefits: [
      "Draws out impurities",
      "Refines skin texture",
      "Maintains moisture balance",
    ],
    ingredients: "Rose clay, natural oils",
    ritual: "Use once daily for a deeper cleanse.",
    image:
      "https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?w=800&q=80",
    isFeatured: false,
  },
  {
    id: "coffee-scrub-soap",
    name: "Coffee Scrub Soap",
    category: "Soaps",
    price: 299,
    description:
      "An invigorating exfoliating soap made with coffee grounds that renews skin texture and improves circulation.",
    tagline: "For renewal and texture.",
    benefits: [
      "Exfoliates dead skin",
      "Improves circulation",
      "Smoothens rough areas",
    ],
    ingredients: "Coffee grounds, nourishing oils",
    ritual: "Use 2–3 times a week. Massage gently before rinsing.",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
    isFeatured: false,
  },
  {
    id: "activated-charcoal-soap",
    name: "Activated Charcoal Soap",
    category: "Soaps",
    price: 299,
    description:
      "A deep cleansing soap with activated charcoal that removes excess oil and clears pores for refreshed, balanced skin.",
    tagline: "For deep cleansing and clarity.",
    benefits: ["Removes excess oil", "Clears pores", "Refreshes skin"],
    ingredients: "Activated charcoal, natural oils",
    ritual: "Use when skin feels heavy or oily.",
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80",
    isFeatured: false,
  },
  {
    id: "peach-seabuckthorn-cream",
    name: "Peach + Seabuckthorn Cream",
    category: "Creams",
    price: 499,
    description:
      "A lightweight daily moisturizer with peach extract and seabuckthorn that hydrates without heaviness.",
    tagline: "Light hydration for everyday use.",
    benefits: [
      "Moisturizes without heaviness",
      "Supports skin barrier",
      "Keeps skin soft",
    ],
    ingredients: "Peach extract, seabuckthorn",
    ritual: "Apply after cleansing. Use daily.",
    image:
      "https://images.unsplash.com/photo-1570194065650-d99fb4a38691?w=800&q=80",
    isFeatured: false,
  },
  {
    id: "white-lotus-vitality-cream",
    name: "White Lotus Vitality Cream",
    category: "Creams",
    price: 599,
    description:
      "A deeply nourishing cream with white lotus extract that intensely hydrates and supports long-term skin health.",
    tagline: "For deeper nourishment and restoration.",
    benefits: [
      "Intensely hydrates",
      "Improves skin texture",
      "Supports long-term skin health",
    ],
    ingredients: "White lotus extract, botanical oils",
    ritual: "Use at night for deeper nourishment.",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80",
    isFeatured: false,
  },
  {
    id: "peach-cocoa-lip-balm",
    name: "Peach + Cocoa Butter Lip Balm",
    category: "Lip Care",
    price: 199,
    description:
      "A nourishing lip balm with peach and cocoa butter that prevents dryness and locks in moisture for soft, healthy lips.",
    tagline: "For everyday protection.",
    benefits: ["Prevents dryness", "Softens lips", "Locks in moisture"],
    ingredients: "Peach, cocoa butter",
    ritual: "Apply throughout the day as needed.",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
    isFeatured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProduct(): Product | undefined {
  return products.find((p) => p.isFeatured);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products;
  return products.filter((p) => p.category === category);
}

export function getCategories(): string[] {
  const categories = [...new Set(products.map((p) => p.category))];
  return ["All", ...categories];
}
