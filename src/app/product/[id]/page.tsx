import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import AddToCartButton from "@/components/AddToCartButton";
import ProductGrid from "@/components/ProductGrid";
import { getProductById, getProducts } from "@/lib/products";
import { generateWhatsAppLink } from "@/lib/whatsapp";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts();
  const whatsappLink = generateWhatsAppLink(product.name, product.price);
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <>
      {/* Breadcrumb + Product Layout */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-24 bg-surface">
        <Container>
          {/* Breadcrumb */}
          <div className="mb-8 md:mb-12">
            <div className="flex items-center gap-2 text-xs font-label uppercase tracking-[0.1em] text-on-surface-variant">
              <Link href="/" className="hover:text-on-surface transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-on-surface transition-colors">
                Shop
              </Link>
              <span>/</span>
              <span className="text-on-surface">{product.name}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            {/* Image */}
            <div className="md:sticky md:top-28 md:self-start">
              <div className="aspect-square bg-surface-container-low relative overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-10">
              {/* Identity */}
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-headline italic">
                  {product.name}
                </h1>
                <p className="text-lg md:text-xl font-headline italic text-on-surface-variant">
                  &ldquo;{product.tagline}&rdquo;
                </p>
                <p className="font-headline text-3xl text-on-surface">
                  ₹{product.price}
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                  What it does
                </h3>
                <div className="space-y-3">
                  {product.benefits.map((benefit, i) => (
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
              </div>

              {/* Ingredients */}
              <div className="space-y-3">
                <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                  Key Ingredients
                </h3>
                <p className="text-sm text-on-surface font-body">
                  {product.ingredients}
                </p>
              </div>

              {/* Ritual */}
              <div className="space-y-3">
                <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                  The Ritual
                </h3>
                <p className="text-sm text-on-surface font-body leading-relaxed">
                  {product.ritual}
                </p>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                  About
                </h3>
                <p className="text-sm text-on-surface-variant font-body leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <AddToCartButton product={product} />
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-8 py-3.5 font-label text-xs uppercase tracking-[0.2em] border-l-4 border-primary hover:bg-surface-container-high transition-colors duration-300"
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
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-24 md:py-32 bg-surface-container-low">
          <Container>
            <div className="text-center mb-16">
              <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
                You may also like
              </span>
              <h2 className="text-3xl md:text-4xl font-headline">
                Continue the ritual
              </h2>
            </div>
            <ProductGrid products={relatedProducts} />
          </Container>
        </section>
      )}
    </>
  );
}
