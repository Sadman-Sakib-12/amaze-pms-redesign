"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { stats } from "@/lib/data";
import { UsersIcon, BuildingIcon, MapIcon, ClockIcon } from "@/lib/icons";

const statIcons = [UsersIcon, BuildingIcon, MapIcon, ClockIcon];

function Counter({ value, label, Icon }: { value: string; label: string; Icon: React.ComponentType<{ className?: string }> }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });
  const num = parseInt(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!inView || !num) return;
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * num);
      setCount(current);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    return () => { setCount(0); };
  }, [inView, num]);

  return (
    <div ref={ref} className="text-center p-8 relative group">
      <div className="absolute inset-0 rounded-2xl bg-white/[0.02] group-hover:bg-white/[0.04] transition-colors duration-500" />
      <div className="relative flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors duration-300">
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-5xl md:text-6xl font-bold gradient-text tabular-nums leading-none">
          {num ? count.toLocaleString() + suffix : value}
        </span>
        <p className="text-white/50 text-xs uppercase tracking-[0.2em]">{label}</p>
      </div>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="py-24 bg-navy-light relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/[0.06]"
        >
          {stats.map((s, i) => (
            <Counter key={s.label} value={s.value} label={s.label} Icon={statIcons[i]} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
