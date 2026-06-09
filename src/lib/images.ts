export const heroImages = {
  image1: "/images/image1.png",
  image2: "/images/image2.jpg",
  image3: "/images/image3.jpg",
  image4: "/images/image4.jpg",
} as const;

export type HeroImageKey = keyof typeof heroImages;
