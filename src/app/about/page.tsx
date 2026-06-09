import Image from "next/image";
import Container from "@/components/Container";
import Button from "@/components/Button";
import CTASection from "@/components/CTASection";

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-surface">
        <Container>
          <div className="max-w-3xl">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              About
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline italic mb-8 leading-tight">
              Made slowly.
              <br />
              Used daily.
            </h1>
          </div>
        </Container>
      </section>

      {/* Brand Story */}
      <section className="py-16 md:py-24 bg-surface-container-low">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            <div className="space-y-6">
              <p className="text-base md:text-lg font-body text-on-surface-variant leading-relaxed">
                Bighi Brothers began with a simple idea — that skincare does not
                need to be complicated.
              </p>
              <p className="text-base md:text-lg font-body text-on-surface-variant leading-relaxed">
                Rooted in traditional understanding and everyday practice, our
                approach draws from a time when beauty was not separate from
                life — but a part of it.
              </p>
              <p className="text-base md:text-lg font-body text-on-surface-variant leading-relaxed">
                In earlier traditions, skincare was not a routine, but a ritual
                — used in homes, in gatherings, and as a quiet form of
                self-care.
              </p>
              <p className="text-base md:text-lg font-body text-on-surface leading-relaxed font-medium">
                We carry that forward.
              </p>
              <p className="text-base md:text-lg font-body text-on-surface-variant leading-relaxed">
                No excess. No noise. Just products that work quietly over time.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[3/4] bg-surface-container relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80"
                  alt="Handmade skincare ritual"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Philosophy */}
      <section className="py-24 md:py-32 bg-surface">
        <Container>
          <div className="text-center mb-16 md:mb-24">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              Our Foundation
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline mb-6">
              True beauty is a balance.
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg font-body leading-relaxed max-w-2xl mx-auto">
              According to ancient Indian thought, true beauty is not
              surface-level. It is a balance of form, of quality, of self.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {[
              {
                term: "RUPAM",
                meaning: "What is seen",
                desc: "The outer form. The visible radiance that comes from skin treated with respect and care.",
              },
              {
                term: "GUNAM",
                meaning: "What is felt",
                desc: "The inner quality. The structural integrity that comes from nourishing what lies beneath.",
              },
              {
                term: "VAYASTYA",
                meaning: "What remains",
                desc: "The lasting self. The vitality that endures through every season of life.",
              },
            ].map((item) => (
              <div key={item.term} className="text-center space-y-6">
                <div className="w-16 h-16 mx-auto border border-primary/20 rounded-full flex items-center justify-center">
                  <span className="font-headline italic text-lg text-primary">
                    {item.term[0]}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-headline italic">{item.term}</h3>
                  <p className="text-[10px] font-label uppercase tracking-[0.15em] text-on-surface-variant">
                    {item.meaning}
                  </p>
                </div>
                <p className="text-sm text-on-surface-variant font-body leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Cultural Context */}
      <section className="py-24 md:py-32 bg-surface-container-low">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <span className="font-headline italic text-lg md:text-xl text-on-surface-variant block">
              आन्तरिकरूपेण चिकित्सा कृता त्वचा बाह्यरूपेण प्रकाशयिष्यति।
            </span>
            <p className="text-base md:text-lg font-body text-on-surface-variant leading-relaxed">
              <em className="font-headline">Skin that is treated within will glow outward.</em>
            </p>
            <p className="text-sm font-body text-on-surface-variant leading-relaxed max-w-xl mx-auto">
              Every product is not a solution, but a step. A small, repeatable
              ritual for skin that prefers balance over correction.
            </p>
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <CTASection
        heading="Begin your ritual."
        subtext="Start with one product. Stay with what works."
      >
        <Button href="/shop" variant="primary">
          Explore Collection
        </Button>
      </CTASection>
    </>
  );
}
