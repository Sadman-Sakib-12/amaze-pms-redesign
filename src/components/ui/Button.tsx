"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function Button({ children, variant = "primary", href, onClick, className = "", type = "button", disabled = false }: ButtonProps) {
  const base = "inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-gold text-navy hover:bg-gold-light",
    outline: "border-2 border-gold text-gold hover:bg-gold hover:text-navy",
    ghost: "text-gold hover:text-gold-light",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return <motion.a href={href} className={cls} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>{children}</motion.a>;
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cls}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}
