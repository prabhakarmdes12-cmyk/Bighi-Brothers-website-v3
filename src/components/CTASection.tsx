import { ReactNode } from "react";

interface CTASectionProps {
  heading: string;
  subtext?: string;
  children?: ReactNode;
  className?: string;
}

export default function CTASection({
  heading,
  subtext,
  children,
  className = "",
}: CTASectionProps) {
  return (
    <section className={`py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20 text-center">
        <h2 className="font-headline italic text-4xl md:text-5xl lg:text-6xl mb-6">
          {heading}
        </h2>
        {subtext && (
          <p className="text-on-surface-variant text-lg font-body font-light max-w-md mx-auto mb-10">
            {subtext}
          </p>
        )}
        {children && <div className="flex justify-center gap-4">{children}</div>}
      </div>
    </section>
  );
}
