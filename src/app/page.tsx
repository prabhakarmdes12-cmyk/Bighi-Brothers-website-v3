import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import ProductGrid from "@/components/ProductGrid";
import CTASection from "@/components/CTASection";
import {
  getProducts,
  getFeaturedProduct,
} from "@/lib/products";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { heroImages } from "@/lib/images";

export default async function HomePage() {
  const featured = await getFeaturedProduct();
  const allProducts = await getProducts();
  const whatsappLink = featured
    ? generateWhatsAppLink(featured.name, featured.price)
    : "#";

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-surface">
        {/* Sanskrit Watermark - enhanced with drift + glow */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {/* Primary large text - slow drift */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="watermark-drift text-[8rem] md:text-[14rem] lg:text-[16rem] font-headline italic whitespace-nowrap text-primary/[0.035] leading-none">
              आन्तरिकरूपेण चिकित्सा कृता त्वचा बाह्यरूपेण प्रकाशयिष्यति।
            </span>
          </div>
          {/* Secondary faint echo - offset and delayed */}
          <div className="absolute top-[15%] left-[5%] flex items-center">
            <span className="watermark-drift text-[6rem] md:text-[10rem] font-headline italic whitespace-nowrap text-primary/[0.015] leading-none" style={{animationDelay: "-8s"}}>
              आन्तरिकरूपेण
            </span>
          </div>
          {/* Ambient glow orbs */}
          <div className="ambient-glow absolute top-[20%] right-[15%] w-64 h-64 md:w-96 md:h-96 rounded-full bg-primary/[0.04] blur-3xl" />
          <div className="ambient-glow absolute bottom-[25%] left-[10%] w-48 h-48 md:w-72 md:h-72 rounded-full bg-primary-container/[0.03] blur-3xl" style={{animationDelay: "-6s"}} />
        </div>

        <Container className="relative z-10 !py-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-screen py-32">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block">
                  Not skincare. A daily ritual.
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline italic leading-[1.1] tracking-tight">
                  Not skincare.
                  <br />A daily{" "}
                  <span className="text-primary">ritual.</span>
                </h1>
              </div>
              <p className="text-lg md:text-xl text-on-surface-variant max-w-md font-body font-light leading-relaxed">
                Your skin remembers what nature intended.
                <br />
                Begin with what is simple. Stay with what works.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button href="/shop" variant="primary">
                  Begin Your Ritual
                </Button>
                <Button href="/shop" variant="secondary">
                  Explore Collection
                </Button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="aspect-[4/5] bg-surface-container-low relative overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/images/video1.mp4" type="video/mp4" />
                </video>
                {/* Floating Quote */}
                <div className="glass-card absolute bottom-8 -left-4 md:-left-8 p-6 md:p-8 max-w-xs hidden lg:block">
                  <p className="font-headline italic text-sm md:text-base leading-snug">
                    &ldquo;Skin that is treated within will glow
                    outward.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. PHILOSOPHY SECTION */}
      <section className="py-24 md:py-32 bg-surface-container-low">
        <Container>
          <div className="max-w-3xl mb-16 md:mb-24">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline mb-8 leading-tight">
              What you use daily becomes part of you.
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg font-body leading-relaxed">
              We believe skincare is not something you fix —
              <br />
              it is something you practice.
              <br />
              <br />
              Not layers. Not routines built on excess.
              <br />
              Just simple, thoughtful steps repeated over time.
              <br />
              <br />
              Made slowly. Used daily.
            </p>
          </div>

          {/* Three Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {/* Rupam */}
            <div className="space-y-6">
              <div className="aspect-[3/4] overflow-hidden">
                <Image
                  src={heroImages.image2}
                  alt="Rupam — Outer Form"
                  width={400}
                  height={533}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-headline italic tracking-wide">
                  RUPAM
                </h3>
                <p className="text-[10px] font-label uppercase tracking-[0.15em] text-on-surface-variant">
                  Outer Form
                </p>
                <p className="text-sm text-on-surface-variant leading-relaxed font-body">
                  The visible radiance. We focus on cleansing that respects the
                  skin&apos;s natural barrier, revealing a luminosity that is
                  inherent, not applied.
                </p>
              </div>
            </div>

            {/* Gunam */}
            <div className="space-y-6 md:pt-12">
              <div className="aspect-[3/4] overflow-hidden">
                <Image
                  src={heroImages.image3}
                  alt="Gunam — Inner Quality"
                  width={400}
                  height={533}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-headline italic tracking-wide">
                  GUNAM
                </h3>
                <p className="text-[10px] font-label uppercase tracking-[0.15em] text-on-surface-variant">
                  Inner Quality
                </p>
                <p className="text-sm text-on-surface-variant leading-relaxed font-body">
                  The structural integrity. Our ingredients work beneath the
                  surface to nourish and strengthen from within.
                </p>
              </div>
            </div>

            {/* Vayastya */}
            <div className="space-y-6 md:pt-24">
              <div className="aspect-[3/4] overflow-hidden">
                <Image
                  src={heroImages.image4}
                  alt="Vayastya — The Essence"
                  width={400}
                  height={533}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl md:text-2xl font-headline italic tracking-wide">
                  VAYASTYA
                </h3>
                <p className="text-[10px] font-label uppercase tracking-[0.15em] text-on-surface-variant">
                  The Essence
                </p>
                <p className="text-sm text-on-surface-variant leading-relaxed font-body">
                  Lasting vitality. A commitment to aging with grace,
                  maintaining the skin&apos;s resilience through every season of
                  life.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. INGREDIENTS SECTION */}
      <section className="py-24 md:py-32 bg-surface">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
                Ingredients
              </span>
              <h2 className="text-3xl md:text-4xl font-headline italic">
                Every ingredient has a role.
              </h2>
            </div>
            <div className="flex gap-3">
              <div
                className="w-10 h-10 rounded-full bg-[#F9DF36]"
                title="Marigold Yellow"
              />
              <div
                className="w-10 h-10 rounded-full bg-[#E8A0BF]"
                title="Rose Pink"
              />
              <div
                className="w-10 h-10 rounded-full bg-[#5A2C12]"
                title="Coffee Brown"
              />
              <div
                className="w-10 h-10 rounded-full bg-[#2D2D2D]"
                title="Charcoal Black"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                name: "Marigold",
                label: "Ingredient 01",
                img: heroImages.image1,
              },
              {
                name: "Rose Clay",
                label: "Ingredient 02",
                img: heroImages.image2,
              },
              {
                name: "Coffee",
                label: "Ingredient 03",
                img: heroImages.image3,
              },
              {
                name: "Charcoal",
                label: "Ingredient 04",
                img: heroImages.image4,
              },
            ].map((ingredient) => (
              <div
                key={ingredient.name}
                className="group relative overflow-hidden bg-surface-container-low aspect-square flex flex-col justify-end p-6 md:p-8"
              >
                <Image
                  src={ingredient.img}
                  alt={ingredient.name}
                  fill
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <div className="relative z-10 bg-surface/80 backdrop-blur-md p-4">
                  <span className="font-label text-[10px] uppercase tracking-[0.15em] block mb-1 text-on-surface-variant">
                    {ingredient.label}
                  </span>
                  <h4 className="font-headline italic text-xl text-on-surface">
                    {ingredient.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. RITUAL SECTION */}
      <section className="py-24 md:py-32 bg-surface-container-low">
        <Container>
          <div className="text-center mb-16 md:mb-24">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              The Ritual
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline">
              Three steps. Nothing more.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {[
              {
                step: "01",
                name: "Cleanse",
                desc: "Remove what the day leaves behind. Prepare your skin to receive.",
                products: [
                  "Marigold Mountain Soap",
                  "Rose Clay Soap",
                  "Coffee Scrub Soap",
                  "Activated Charcoal Soap",
                ],
              },
              {
                step: "02",
                name: "Treat",
                desc: "Support what your skin is already doing. Do not interrupt it.",
                products: ["Coffee Scrub Soap"],
              },
              {
                step: "03",
                name: "Moisturize",
                desc: "Seal, protect, and restore balance.",
                products: [
                  "Peach + Seabuckthorn Cream",
                  "White Lotus Vitality Cream",
                ],
              },
            ].map((ritual) => (
              <div key={ritual.step} className="space-y-8">
                <div className="space-y-4">
                  <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em]">
                    Step {ritual.step}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-headline italic">
                    {ritual.name}
                  </h3>
                  <p className="text-sm text-on-surface-variant font-body leading-relaxed">
                    {ritual.desc}
                  </p>
                </div>
                <div className="space-y-2">
                  {ritual.products.map((product) => (
                    <div
                      key={product}
                      className="py-3 border-b border-surface-container-high last:border-b-0"
                    >
                      <span className="text-xs font-label uppercase tracking-[0.1em] text-on-surface-variant">
                        {product}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. FEATURED PRODUCT */}
      {featured && (
        <section className="py-24 md:py-32 bg-surface overflow-hidden">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
              {/* Content */}
              <div className="order-2 md:order-1 space-y-8">
                <div>
                  <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
                    Featured
                  </span>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline italic">
                    {featured.name}
                  </h2>
                  <p className="text-on-surface-variant italic mt-3 text-lg md:text-xl font-headline">
                    &ldquo;{featured.tagline}&rdquo;
                  </p>
                </div>
                <div className="space-y-4">
                  {featured.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary mt-0.5 flex-shrink-0"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <p className="text-sm text-on-surface-variant font-body">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="font-headline text-2xl text-on-surface">
                  ₹{featured.price}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-surface-container-highest text-on-surface px-8 py-3.5 font-label text-xs uppercase tracking-[0.2em] border-l-4 border-primary hover:bg-surface-container-high transition-colors duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    Order on WhatsApp
                  </a>
                  <Link
                    href={`/product/${featured.id}`}
                    className="inline-flex items-center px-8 py-3.5 text-sm font-label uppercase tracking-[0.1em] text-on-surface-variant underline underline-offset-4 decoration-outline-variant hover:text-on-surface transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              {/* Image */}
              <div className="order-1 md:order-2">
                <div className="relative group">
                  <div className="absolute inset-8 md:inset-10 border border-primary/20 -z-10 translate-x-4 translate-y-4" />
                  <div className="relative aspect-square bg-surface-container-lowest shadow-2xl overflow-hidden p-8 md:p-12">
                    <Image
                      src={featured.image}
                      alt={featured.name}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-1000 ease-out"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* 6. PRODUCT GRID / COLLECTION */}
      <section className="py-24 md:py-32 bg-surface-container-low">
        <Container>
          <div className="text-center mb-16">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              The Collection
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline mb-4">
              Everything you need. Nothing you don&apos;t.
            </h2>
            <p className="text-on-surface-variant text-base font-body max-w-md mx-auto">
              Eight products. Designed to work together as a ritual.
            </p>
          </div>
          <ProductGrid products={allProducts} />
        </Container>
      </section>

      {/* 7. TRUST SECTION */}
      <section className="py-20 md:py-24 bg-surface">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              {
                label: "Handmade in small batches",
              },
              {
                label: "Natural oils, clays & botanicals",
              },
              {
                label: "No unnecessary additives",
              },
              {
                label: "Designed for daily use",
              },
            ].map((item) => (
              <div key={item.label} className="text-center space-y-4">
                <div className="w-12 h-12 mx-auto border border-outline-variant/20 rounded-full flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <p className="text-xs font-label uppercase tracking-[0.1em] text-on-surface-variant leading-relaxed">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. FINAL CTA */}
      <CTASection
        heading="Begin your ritual."
        subtext="Start with one product. Stay with what works."
        className="bg-surface-container-low"
      >
        <Button href="/shop" variant="primary">
          Explore Collection
        </Button>
      </CTASection>
    </>
  );
}
