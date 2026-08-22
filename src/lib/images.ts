export const heroImages = {
  image1: "/images/image1.png",
  image2: "/products/1774015513407.png", // Rose Clay
  image3: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80", // Coffee Scrub
  image4: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80", // Activated Charcoal
} as const;

export type HeroImageKey = keyof typeof heroImages;
