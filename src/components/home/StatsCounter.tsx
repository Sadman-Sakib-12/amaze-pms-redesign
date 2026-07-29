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
    <div ref={ref} className="text-center p-8">
      <span className="text-4xl md:text-5xl font-bold text-gold">{num ? count.toLocaleString() + suffix : value}</span>
      <p className="text-white/70 text-sm mt-2 uppercase tracking-wider">{label}</p>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="py-20 bg-navy-light">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => <Counter key={s.label} value={s.value} label={s.label} />)}
        </motion.div>
      </div>
    </section>
  );
}
