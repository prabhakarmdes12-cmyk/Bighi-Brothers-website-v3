"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cartStore";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    subtotal,
  } = useCartStore();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const cartSubtotal = subtotal();
  const whatsappLink = generateWhatsAppLink(
    items.map((i) => i.product.name).join(", "),
    cartSubtotal,
    1
  );

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-on-surface/30 z-50 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-surface z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-surface-container-high">
          <div>
            <h2 className="font-headline text-xl">Your Ritual</h2>
            <p className="text-xs font-label uppercase tracking-[0.1em] text-on-surface-variant mt-1">
              Your ritual is waiting.
            </p>
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="font-headline italic text-2xl text-on-surface-variant mb-4">
                Start with one product.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="text-xs font-label uppercase tracking-[0.2em] text-primary hover:underline underline-offset-4"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 pb-6 border-b border-surface-container-high"
                >
                  <div className="w-20 h-20 relative bg-surface-container-low flex-shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h4 className="font-headline text-sm">
                      {item.product.name}
                    </h4>
                    <p className="text-xs font-label text-on-surface-variant">
                      ₹{item.product.price}
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="w-7 h-7 border border-outline-variant/30 flex items-center justify-center text-sm hover:bg-surface-container-low transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-sm font-label w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="w-7 h-7 border border-outline-variant/30 flex items-center justify-center text-sm hover:bg-surface-container-low transition-colors cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="ml-auto text-[10px] font-label uppercase tracking-[0.1em] text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-8 py-6 border-t border-surface-container-high space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-label text-sm uppercase tracking-[0.1em] text-on-surface-variant">
                Subtotal
              </span>
              <span className="font-headline text-xl">₹{cartSubtotal}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full ritual-gradient text-on-primary py-3.5 text-center font-label text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all duration-300"
            >
              Checkout
            </Link>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-surface-container-highest text-on-surface py-3.5 text-center font-label text-xs uppercase tracking-[0.2em] border-l-4 border-primary hover:bg-surface-container-high transition-colors duration-300"
            >
              Complete on WhatsApp
            </a>
          </div>
        )}
      </div>
    </>
  );
}
