"use client";

import { InputHTMLAttributes, useState } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function InputField({ label, id, ...props }: InputFieldProps) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const isActive = focused || hasValue;

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`absolute left-0 transition-all duration-300 ease-out pointer-events-none ${
          isActive
            ? "-top-5 text-[10px] uppercase tracking-[0.2em] text-primary"
            : "top-3 text-sm text-on-surface-variant"
        }`}
      >
        {label}
      </label>
      <input
        id={id}
        className="w-full bg-transparent border-b border-outline-variant/30 py-3 text-sm text-on-surface font-body focus:outline-none focus:border-primary transition-colors duration-300"
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value !== "");
        }}
        onChange={(e) => setHasValue(e.target.value !== "")}
        {...props}
      />
    </div>
  );
}
