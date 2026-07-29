"use client";

import { motion } from "framer-motion";

interface IconBoxProps {
  icon: React.ReactNode;
  variant?: "outline" | "filled" | "gradient";
  size?: "sm" | "md" | "lg";
  className?: string;
  glow?: boolean;
}

const sizeMap = {
  sm: "w-10 h-10 text-base",
  md: "w-14 h-14 text-xl",
  lg: "w-20 h-20 text-3xl",
};

export default function IconBox({ icon, variant = "gradient", size = "md", className = "", glow = false }: IconBoxProps) {
  const base = `relative flex items-center justify-center shrink-0 ${sizeMap[size]} rounded-2xl transition-all duration-300`;

  const variants: Record<string, string> = {
    outline: "border border-gold/30 text-gold bg-gold-subtle",
    filled: "bg-gold/15 text-gold",
    gradient: "bg-gradient-to-br from-gold to-gold-dark text-white shadow-lg shadow-gold/20",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.08, transition: { duration: 0.25 } }}
      className={`${base} ${variants[variant]} ${glow ? "premium-shadow-gold" : ""} ${className}`}
    >
      {glow && (
        <div className="absolute inset-0 rounded-2xl bg-gold/10 blur-xl -z-10" />
      )}
      {icon}
    </motion.div>
  );
}
