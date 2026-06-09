import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";

const journalPosts = [
  {
    id: 1,
    title: "The Art of Slow Skincare",
    excerpt:
      "Why taking your time with skincare leads to better results — and a calmer mind.",
    date: "March 2024",
    category: "Philosophy",
  },
  {
    id: 2,
    title: "Understanding Marigold",
    excerpt:
      "The ancient flower that has been calming skin for centuries. What makes it special.",
    date: "February 2024",
    category: "Ingredients",
  },
  {
    id: 3,
    title: "Three Steps to Daily Balance",
    excerpt:
      "Our cleanse-treat-moisturize ritual explained. Why simplicity works.",
    date: "January 2024",
    category: "Ritual",
  },
  {
    id: 4,
    title: "Why We Choose Clay",
    excerpt:
      "Different clays, different purposes. How rose clay became our signature.",
    date: "December 2023",
    category: "Ingredients",
  },
  {
    id: 5,
    title: "Handmade in Small Batches",
    excerpt:
      "What it means to make skincare by hand — and why we won't scale up.",
    date: "November 2023",
    category: "Process",
  },
  {
    id: 6,
    title: "The Sanskrit of Skin",
    excerpt:
      "Rupam, Gunam, Vayastya — ancient concepts that guide our formulations.",
    date: "October 2023",
    category: "Philosophy",
  },
];

export default function JournalPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-surface">
        <Container>
          <div className="max-w-2xl">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              Journal
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline italic mb-6">
              Thoughts on ritual.
            </h1>
            <p className="text-on-surface-variant text-base md:text-lg font-body leading-relaxed">
              Ideas, ingredients, and the quiet philosophy behind what we make.
            </p>
          </div>
        </Container>
      </section>

      {/* Grid */}
      <section className="py-16 md:py-24 bg-surface-container-low">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {journalPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-surface-container-lowest p-8 hover:shadow-lg hover:shadow-on-surface/5 transition-all duration-300 cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-label uppercase tracking-[0.15em] text-primary">
                      {post.category}
                    </span>
                    <span className="text-[10px] font-label uppercase tracking-[0.1em] text-on-surface-variant">
                      {post.date}
                    </span>
                  </div>
                  <h3 className="font-headline text-xl group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant font-body leading-relaxed">
                    {post.excerpt}
                  </p>
                  <span className="text-xs font-label uppercase tracking-[0.15em] text-on-surface-variant underline underline-offset-4 decoration-outline-variant group-hover:text-on-surface transition-colors inline-block">
                    Read more
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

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
