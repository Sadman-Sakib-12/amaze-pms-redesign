"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -5 } : undefined}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
