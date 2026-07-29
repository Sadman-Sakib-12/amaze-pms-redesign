"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  variant?: "default" | "elevated" | "bordered" | "glow";
  intensity?: "light" | "medium" | "heavy";
}

const blurMap = {
  light: "backdrop-blur-lg saturate-[1.1]",
  medium: "backdrop-blur-2xl saturate-[1.2]",
  heavy: "backdrop-blur-3xl saturate-[1.3]",
};

const variantStyles: Record<string, string> = {
  default: "border border-white/20 bg-white/10 shadow-xl",
  elevated: "border border-white/20 bg-white/10 shadow-2xl shadow-black/10",
  bordered: "border border-gold/20 bg-white/10 shadow-xl hover:border-gold/40",
  glow: "border border-white/20 bg-white/10 shadow-xl shadow-gold/10 hover:shadow-gold/20",
};

export default function GlassCard({
  children,
  className = "",
  hover = true,
  glow = false,
  variant = "default",
  intensity = "medium",
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              scale: 1.02,
              y: -8,
              transition: { type: "spring", stiffness: 400, damping: 20 },
            }
          : undefined
      }
      className={`relative rounded-2xl ${blurMap[intensity]} ${variantStyles[variant]} ${glow ? "shadow-gold/15" : ""} ${className}`}
    >
      <div className="absolute inset-0 rounded-2xl bg-[repeating-conic-gradient(rgba(255,255,255,0.02)_0%_25%,transparent_0%_50%)] bg-[length:2px_2px] pointer-events-none opacity-40" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
