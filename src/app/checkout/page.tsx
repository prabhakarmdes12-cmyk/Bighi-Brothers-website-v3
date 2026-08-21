"use client";

import { useState } from "react";
import Container from "@/components/Container";
import InputField from "@/components/InputField";
import Button from "@/components/Button";
import { useCartStore } from "@/lib/store/cartStore";
import Image from "next/image";

export default function CheckoutPage() {
  const { items, subtotal } = useCartStore();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const cartSubtotal = subtotal();

  const handleWhatsAppOrder = async () => {
    try {
      // 1. Submit order to Chiti Console
      await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName: formData.name,
          phone: formData.phone,
          address: `${formData.address}, ${formData.city} - ${formData.pincode}`,
          totalAmount: cartSubtotal,
          source: 'WhatsApp Web',
          items: items.map(item => ({
            productId: item.product.id,
            quantity: item.quantity,
            price: item.product.price
          }))
        })
      });
    } catch (error) {
      console.error("Failed to sync order with Chiti Console:", error);
    }

    // 2. Format WhatsApp message
    const orderDetails = items
      .map(
        (item) =>
          `${item.product.name} x${item.quantity} — ₹${item.product.price * item.quantity}`
      )
      .join("\n");

    const message = `Hi, I want to place an order:

${orderDetails}

Total: ₹${cartSubtotal}

Name: ${formData.name}
Phone: ${formData.phone}
Address: ${formData.address}, ${formData.city} - ${formData.pincode}

Please confirm my order.`;

    const link = `https://wa.me/919523180794?text=${encodeURIComponent(message)}`;
    window.open(link, "_blank");
  };

  if (items.length === 0) {
    return (
      <section className="pt-32 pb-24 md:pt-40 md:pb-32 bg-surface">
        <Container>
          <div className="text-center max-w-md mx-auto">
            <h1 className="text-3xl md:text-4xl font-headline italic mb-6">
              Your ritual is empty.
            </h1>
            <p className="text-on-surface-variant font-body mb-8">
              Start with one product. Stay with what works.
            </p>
            <Button href="/shop" variant="primary">
              Explore Collection
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <>
      <section className="pt-28 pb-16 md:pt-32 md:pb-24 bg-surface">
        <Container>
          <div className="max-w-2xl mb-12">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              Checkout
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-headline italic mb-4">
              Almost there.
            </h1>
            <p className="text-on-surface-variant text-base font-body">
              We&apos;ll confirm your order shortly after.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Form */}
            <div className="lg:col-span-3 space-y-10">
              <div className="space-y-8">
                <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                  Your Details
                </h3>
                <div className="space-y-6">
                  <InputField
                    label="Full Name"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  <InputField
                    label="Phone Number"
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                  <InputField
                    label="Address"
                    id="address"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                  />
                  <div className="grid grid-cols-2 gap-6">
                    <InputField
                      label="City"
                      id="city"
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                    />
                    <InputField
                      label="Pincode"
                      id="pincode"
                      value={formData.pincode}
                      onChange={(e) =>
                        setFormData({ ...formData, pincode: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="space-y-6">
                <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                  Payment Options
                </h3>
                <div className="space-y-4">
                  <div className="p-6 bg-surface-container-low border border-outline-variant/10">
                    <h4 className="font-label text-xs uppercase tracking-[0.15em] text-on-surface mb-2">
                      UPI Payment
                    </h4>
                    <p className="text-sm text-on-surface-variant font-body">
                      Pay via UPI after order confirmation. We&apos;ll share
                      details on WhatsApp.
                    </p>
                  </div>
                  <div className="p-6 bg-surface-container-low border border-outline-variant/10">
                    <h4 className="font-label text-xs uppercase tracking-[0.15em] text-on-surface mb-2">
                      Cash on Delivery
                    </h4>
                    <p className="text-sm text-on-surface-variant font-body">
                      Pay when your order arrives. Available for select areas.
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={handleWhatsAppOrder}
                >
                  Place Order
                </Button>
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-surface-container-highest text-on-surface py-3.5 font-label text-xs uppercase tracking-[0.2em] border-l-4 border-primary hover:bg-surface-container-high transition-colors duration-300 cursor-pointer"
                >
                  Complete Order on WhatsApp
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-surface-container-low p-6 md:p-8 sticky top-28">
                <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-6">
                  Order Summary
                </h3>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="w-16 h-16 relative bg-surface-container flex-shrink-0">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-headline text-sm">
                          {item.product.name}
                        </h4>
                        <p className="text-xs font-label text-on-surface-variant">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-label text-sm">
                        ₹{item.product.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-surface-container-high pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-label text-sm uppercase tracking-[0.1em] text-on-surface-variant">
                      Total
                    </span>
                    <span className="font-headline text-2xl">
                      ₹{cartSubtotal}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
