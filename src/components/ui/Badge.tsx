interface BadgeProps {
  children: string;
  variant?: "gold" | "navy" | "outline" | "ghost";
  size?: "sm" | "md";
  dot?: boolean;
  className?: string;
}

const variants = {
  gold: "bg-gold text-navy font-semibold",
  navy: "bg-navy-light text-gold font-medium",
  outline: "border border-gold/30 text-gold font-medium",
  ghost: "text-gold/70 font-medium",
};

const sizes = {
  sm: "px-3 py-1 text-[10px]",
  md: "px-4 py-1.5 text-xs",
};

export default function Badge({ children, variant = "gold", size = "sm", dot = false, className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full uppercase tracking-[0.15em] ${variants[variant]} ${sizes[size]} ${className}`}>
      {dot && <span className="w-1 h-1 rounded-full bg-current" />}
      {children}
    </span>
  );
}
