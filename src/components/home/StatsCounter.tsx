"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

function Counter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center p-8">
      <span className="text-4xl md:text-5xl font-bold text-gold">
        {count.toLocaleString()}{suffix}
      </span>
      <p className="text-white/70 text-sm mt-2 uppercase tracking-wider">{label}</p>
    </div>
  );
}

const stats = [
  { end: 15000, suffix: "+", label: "Work Force" },
  { end: 200, suffix: "+", label: "Clients" },
  { end: 20, suffix: "M+", label: "Sq.ft Managed" },
  { end: 25, suffix: "+", label: "Years Experience" },
];

export default function StatsCounter() {
  return (
    <section className="py-20 bg-navy-light">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <Counter key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
