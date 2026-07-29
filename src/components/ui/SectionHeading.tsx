"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  center?: boolean;
  light?: boolean;
  align?: "left" | "center" | "right";
  ornament?: "none" | "line" | "dots" | "diamond";
  size?: "sm" | "md" | "lg";
}

const titleSize = {
  sm: "text-2xl md:text-3xl lg:text-4xl",
  md: "text-3xl md:text-4xl lg:text-5xl",
  lg: "text-4xl md:text-5xl lg:text-6xl",
};

const ornamentElements: Record<string, React.ReactNode> = {
  none: null,
  line: null,
  dots: (
    <div className="flex items-center gap-1.5 mt-4">
      <span className="w-1 h-1 rounded-full bg-gold/30" />
      <span className="w-1 h-1 rounded-full bg-gold/60" />
      <span className="w-1 h-1 rounded-full bg-gold/30" />
    </div>
  ),
  diamond: (
    <div className="flex items-center gap-2 mt-4">
      <span className="w-1.5 h-1.5 rotate-45 border border-gold/30" />
      <span className="w-2 h-2 rotate-45 bg-gold/20" />
      <span className="w-1.5 h-1.5 rotate-45 border border-gold/30" />
    </div>
  ),
};

export default function SectionHeading({
  subtitle,
  title,
  description,
  center = true,
  light = false,
  align,
  ornament = "none",
  size = "md",
}: SectionHeadingProps) {
  const { ref, controls } = useScrollAnimation(0.1);
  const textAlign = align || (center ? "center" : "left");

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
      }}
      className={`mb-14 ${textAlign === "center" ? "text-center" : textAlign === "right" ? "text-right" : "text-left"}`}
    >
      {subtitle && (
        <span className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] mb-4 ${light ? "text-gold-light" : "text-gold"}`}>
          {textAlign !== "center" && textAlign === "right" && <span className={`h-px flex-1 ${light ? "bg-gold-light/50" : "bg-gold/50"}`} />}
          {textAlign === "center" && <span className={`h-px w-8 ${light ? "bg-gold-light/50" : "bg-gold/50"}`} />}
          {subtitle}
          {textAlign === "center" && <span className={`h-px w-8 ${light ? "bg-gold-light/50" : "bg-gold/50"}`} />}
          {textAlign !== "center" && textAlign !== "right" && <span className={`h-px flex-1 ${light ? "bg-gold-light/50" : "bg-gold/50"}`} />}
        </span>
      )}
      <h2 className={`${titleSize[size]} font-bold leading-[1.1] tracking-tight text-balance ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {ornamentElements[ornament]}
      {description && (
        <p className={`mt-5 text-base md:text-lg leading-relaxed max-w-3xl ${textAlign === "center" ? "mx-auto" : ""} ${light ? "text-white/60" : "text-gray-500"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
