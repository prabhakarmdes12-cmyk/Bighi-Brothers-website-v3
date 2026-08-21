export const heroImages = {
  image1: "/images/image1.png",
  image2: "/products/1774015513407.png", // Rose Clay
  image3: "/products/1775110644665.png", // Coffee Scrub
  image4: "/products/1775150884889~2.png", // Activated Charcoal
} as const;

export type HeroImageKey = keyof typeof heroImages;
