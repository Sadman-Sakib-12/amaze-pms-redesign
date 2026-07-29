interface DividerProps {
  variant?: "line" | "gold" | "ornament" | "wave";
  className?: string;
}

export default function Divider({ variant = "line", className = "" }: DividerProps) {
  if (variant === "gold") {
    return (
      <div className={`relative ${className}`}>
        <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>
    );
  }

  if (variant === "ornament") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
          <span className="w-2 h-2 rotate-45 border border-gold/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
        </div>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gold/30 to-transparent" />
      </div>
    );
  }

  if (variant === "wave") {
    return (
      <div className={`relative overflow-hidden h-4 ${className}`}>
        <svg className="absolute inset-0 w-full h-4 text-gold/15" viewBox="0 0 1200 16" preserveAspectRatio="none">
          <path d="M0,8 Q30,0 60,8 T120,8 T180,8 T240,8 T300,8 T360,8 T420,8 T480,8 T540,8 T600,8 T660,8 T720,8 T780,8 T840,8 T900,8 T960,8 T1020,8 T1080,8 T1140,8 T1200,8" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent ${className}`} />
  );
}
