import { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "whatsapp";
  href?: string;
  className?: string;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  href,
  className = "",
  fullWidth = false,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-label text-xs uppercase tracking-[0.2em] transition-all duration-300 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "glass-btn-primary text-on-primary px-8 py-3.5 hover:-translate-y-0.5",
    secondary:
      "glass-btn-ghost text-on-surface px-8 py-3.5",
    whatsapp:
      "bg-surface-container-highest text-on-surface px-8 py-3.5 border-l-4 border-primary hover:bg-surface-container-high",
  };

  const width = fullWidth ? "w-full" : "";

  const classes = `${base} ${variants[variant]} ${width} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
