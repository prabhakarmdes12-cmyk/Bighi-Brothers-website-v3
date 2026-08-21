import Container from "@/components/Container";
import { getProducts, getCategories } from "@/lib/products";
import ShopClient from "./ShopClient";

export default async function ShopPage() {
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-surface">
        <Container>
          <div className="max-w-2xl">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              Shop
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline italic mb-6">
              The Collection
            </h1>
            <p className="text-on-surface-variant text-base md:text-lg font-body leading-relaxed">
              Eight products. Designed to work together as a ritual.
              <br />
              Simple, intentional, and rooted in nature.
            </p>
          </div>
        </Container>
      </section>

      <ShopClient products={products} categories={categories} />
    </>
  );
}
