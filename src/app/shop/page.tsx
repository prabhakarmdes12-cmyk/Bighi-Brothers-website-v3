"use client";

import { useState } from "react";
import Container from "@/components/Container";
import ProductGrid from "@/components/ProductGrid";
import { products, getCategories } from "@/lib/products";

export default function ShopPage() {
  const categories = getCategories();
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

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

      {/* Filter Bar */}
      <section className="py-6 bg-surface border-b border-surface-container-high">
        <Container>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-6 py-2.5 font-label text-[10px] uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Product Grid */}
      <section className="py-16 md:py-24 bg-surface">
        <Container>
          <ProductGrid products={filtered} />
        </Container>
      </section>
    </>
  );
}
