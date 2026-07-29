"use client";

import { motion } from "framer-motion";
import { ReactNode, useState } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "gradient" | "premium";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
  size = "md",
  loading = false,
  leftIcon,
  rightIcon,
}: ButtonProps) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const sizes = {
    sm: "px-5 py-2.5 text-xs",
    md: "px-7 py-3 text-sm",
    lg: "px-9 py-4 text-base",
  };

  const base = `relative inline-flex items-center gap-2.5 rounded-full font-semibold transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden ${sizes[size]}`;

  const variants: Record<string, string> = {
    primary: "bg-gold text-navy hover:bg-gold-light hover:shadow-lg hover:shadow-gold/25 active:scale-[0.97]",
    outline: "border-2 border-gold/60 text-gold hover:bg-gold hover:text-navy hover:shadow-lg hover:shadow-gold/20 active:scale-[0.97]",
    ghost: "text-gold hover:text-gold-light hover:bg-white/5 active:scale-[0.97]",
    gradient: "bg-gradient-to-r from-gold to-gold-light text-navy hover:from-gold-light hover:to-gold hover:shadow-xl hover:shadow-gold/30 active:scale-[0.97]",
    premium: "bg-gradient-to-r from-gold via-gold-light to-gold text-navy shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30 active:scale-[0.97] before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent",
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);
    onClick?.();
  };

  const cls = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
          <span>{children}</span>
        </span>
      ) : (
        <span className="flex items-center gap-2.5">
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </span>
      )}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute w-8 h-8 rounded-full bg-white/30 -translate-x-1/2 -translate-y-1/2 animate-[ripple_0.6s_ease-out] pointer-events-none"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={cls}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      className={cls}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
    >
      {content}
    </motion.button>
  );
}
