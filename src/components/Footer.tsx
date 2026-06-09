import Link from "next/link";
import Container from "./Container";

const discoveryLinks = [
  { href: "/shop", label: "The Ritual" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];

const supportLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/contact", label: "Shipping" },
  { href: "/contact", label: "Privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-surface-container-low w-full py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="font-headline italic text-xl text-on-surface">
              Bighi Brothers
            </div>
            <p className="text-xs font-label uppercase tracking-[0.15em] text-on-surface-variant max-w-xs leading-loose">
              Handmade natural skincare designed as a daily practice — simple,
              intentional, and rooted in both nature and tradition.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h5 className="font-headline text-lg text-on-surface">
                Discovery
              </h5>
              <ul className="space-y-2">
                {discoveryLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs font-label uppercase tracking-[0.15em] text-on-surface-variant hover:text-on-surface transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-headline text-lg text-on-surface">Support</h5>
              <ul className="space-y-2">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs font-label uppercase tracking-[0.15em] text-on-surface-variant hover:text-on-surface transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h5 className="font-headline text-lg text-on-surface">
              Newsletter
            </h5>
            <div className="relative">
              <input
                type="email"
                placeholder="YOUR EMAIL"
                className="w-full bg-transparent border-b border-outline-variant/30 py-2 text-xs font-label tracking-[0.15em] focus:outline-none focus:border-primary transition-colors"
              />
              <button className="absolute right-0 bottom-2 text-primary font-label text-[10px] tracking-[0.2em] font-bold cursor-pointer hover:opacity-70 transition-opacity">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-surface-container-high text-center">
          <p className="text-[10px] font-label uppercase tracking-[0.2em] text-on-surface-variant">
            &copy; 2024 Bighi Brothers. RUPAM &bull; GUNAM &bull; VAYASTYA
          </p>
        </div>
      </Container>
    </footer>
  );
}
