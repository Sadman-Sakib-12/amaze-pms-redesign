"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { stats } from "@/lib/data";

function Counter({ value, label }: { value: string; label: string }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });
  const num = parseInt(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!inView || !num) return;
    let current = 0;
    const step = Math.ceil(num / (2000 / 16));
    const timer = setInterval(() => {
      current += step;
      if (current >= num) { setCount(num); clearInterval(timer); }
      else { setCount(current); }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, num]);

  return (
    <div ref={ref} className="text-center p-8 relative group">
      <div className="absolute inset-0 rounded-2xl bg-white/[0.02] group-hover:bg-white/[0.04] transition-colors duration-500" />
      <span className="relative text-5xl md:text-6xl font-bold gradient-text">{num ? count.toLocaleString() + suffix : value}</span>
      <p className="relative text-white/50 text-sm mt-3 uppercase tracking-widest text-xs">{label}</p>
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
          {stats.map((s) => <Counter key={s.label} value={s.value} label={s.label} />)}
        </motion.div>
      </div>
    </section>
  );
}
