"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { useCartStore } from "@/lib/store/cartStore";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCartStore();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex-1 space-y-3">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="w-10 h-10 border border-outline-variant/30 flex items-center justify-center text-sm hover:bg-surface-container-low transition-colors cursor-pointer"
        >
          -
        </button>
        <span className="text-sm font-label w-8 text-center">{quantity}</span>
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="w-10 h-10 border border-outline-variant/30 flex items-center justify-center text-sm hover:bg-surface-container-low transition-colors cursor-pointer"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAdd}
        className={`w-full ritual-gradient text-on-primary py-3.5 font-label text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer ${
          added ? "!bg-green-600 !shadow-green-600/20" : ""
        }`}
      >
        {added ? "Added" : "Add to Ritual"}
      </button>
    </div>
  );
}
