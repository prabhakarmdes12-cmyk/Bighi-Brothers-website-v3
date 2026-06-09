"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { useCartStore } from "@/lib/store/cartStore";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCartStore();
  const whatsappLink = generateWhatsAppLink(product.name, product.price);

  return (
    <div className="group glass-product-card p-5">
      {/* Image */}
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-square bg-surface-container-low overflow-hidden mb-5">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          {product.isFeatured && (
            <span className="absolute top-3 left-3 bg-primary text-on-primary text-[10px] font-label uppercase tracking-[0.15em] px-3 py-1">
              Featured
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="space-y-2">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-headline text-lg text-on-surface group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs font-label uppercase tracking-[0.1em] text-on-surface-variant">
          {product.tagline}
        </p>
        <p className="font-label text-sm text-on-surface">
          ₹{product.price}
        </p>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 text-[10px] font-label uppercase tracking-[0.15em] py-2.5 glass-btn-ghost text-on-surface cursor-pointer"
          >
            Add to Cart
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-[10px] font-label uppercase tracking-[0.15em] py-2.5 bg-surface-container-highest text-on-surface border-l-2 border-primary hover:bg-surface-container-high transition-colors duration-300 text-center"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
