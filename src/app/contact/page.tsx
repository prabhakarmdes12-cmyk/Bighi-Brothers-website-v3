"use client";

import { useState } from "react";
import Container from "@/components/Container";
import InputField from "@/components/InputField";
import Button from "@/components/Button";
export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    alert("Thank you for reaching out. We'll get back to you soon.");
  };

  const whatsappLink = (() => {
    const message = "Hi, I'd like to know more about Bighi Brothers products.";
    return `https://wa.me/919523180794?text=${encodeURIComponent(message)}`;
  })();

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-surface">
        <Container>
          <div className="max-w-2xl">
            <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] block mb-4">
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline italic mb-6">
              Get in touch.
            </h1>
            <p className="text-on-surface-variant text-base md:text-lg font-body leading-relaxed">
              Questions about our products, your order, or anything else?
              <br />
              We&apos;re here to help.
            </p>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 bg-surface-container-low">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <div className="space-y-8">
              <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                Send a message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-8">
                <InputField
                  label="Your Name"
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
                <InputField
                  label="Email"
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
                <div className="relative">
                  <label
                    htmlFor="message"
                    className="absolute -top-5 text-[10px] uppercase tracking-[0.2em] text-primary left-0"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-outline-variant/30 py-3 text-sm text-on-surface font-body focus:outline-none focus:border-primary transition-colors duration-300 resize-none"
                  />
                </div>
                <Button type="submit" variant="primary">
                  Send Message
                </Button>
              </form>
            </div>

            {/* WhatsApp CTA */}
            <div className="space-y-8">
              <h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                Prefer WhatsApp?
              </h3>
              <div className="bg-surface p-8 md:p-12 space-y-6">
                <p className="text-base font-body text-on-surface-variant leading-relaxed">
                  For faster responses, reach us directly on WhatsApp. We
                  typically respond within a few hours.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-surface-container-highest text-on-surface px-8 py-4 font-label text-xs uppercase tracking-[0.2em] border-l-4 border-primary hover:bg-surface-container-high transition-colors duration-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              <div className="space-y-4">
                <h4 className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                  Other ways to reach us
                </h4>
                <div className="space-y-2 text-sm text-on-surface-variant font-body">
                  <p>
                    <span className="text-on-surface font-medium">Email:</span>{" "}
                    hello@bighibrothers.com
                  </p>
                  <p>
                    <span className="text-on-surface font-medium">Hours:</span>{" "}
                    Mon — Sat, 10am — 6pm
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
