"use client";

import { useState } from "react";
import Container from "@/components/Container";
import ProductGrid from "@/components/ProductGrid";
import { Product } from "@/lib/types";

interface ShopClientProps {
  products: Product[];
  categories: string[];
}

export default function ShopClient({ products, categories }: ShopClientProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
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
