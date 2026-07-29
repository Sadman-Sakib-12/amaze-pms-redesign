"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";

const floatingShapes = [
  { size: 300, x: "10%", y: "15%", delay: 0, duration: 8, color: "gold" },
  { size: 200, x: "75%", y: "20%", delay: 1, duration: 10, color: "gold" },
  { size: 150, x: "85%", y: "60%", delay: 2, duration: 7, color: "white" },
  { size: 250, x: "5%", y: "70%", delay: 0.5, duration: 9, color: "gold" },
  { size: 100, x: "50%", y: "10%", delay: 1.5, duration: 6, color: "white" },
];

function FloatingShape({ size, x, y, delay, duration, color }: { size: number; x: string; y: string; delay: number; duration: number; color: string }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${color === "gold" ? "bg-gold/15" : "bg-white/5"}`}
      style={{ width: size, height: size, left: x, top: y }}
      animate={{
        y: [0, -30, 0, 20, 0],
        x: [0, 15, -10, 5, 0],
        scale: [1, 1.1, 0.95, 1.05, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function ParticleField() {
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gold/30"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      mouseX.set((e.clientX - window.innerWidth / 2) * 0.02);
      mouseY.set((e.clientY - window.innerHeight / 2) * 0.02);
    };
    window.addEventListener("mousemove", handle, { passive: true });
    return () => window.removeEventListener("mousemove", handle);
  }, [mouseX, mouseY]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
      <FloatingShape size={300} x="10%" y="15%" delay={0} duration={8} color="gold" />
      <FloatingShape size={200} x="75%" y="20%" delay={1} duration={10} color="gold" />
      <FloatingShape size={150} x="85%" y="60%" delay={2} duration={7} color="white" />
      <FloatingShape size={250} x="5%" y="70%" delay={0.5} duration={9} color="gold" />
      <FloatingShape size={100} x="50%" y="10%" delay={1.5} duration={6} color="white" />
      <ParticleField />

      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen pt-24 pb-16">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3 text-gold text-xs font-bold uppercase tracking-[0.25em] mb-6"
              >
                <span className="h-px w-8 bg-gold/60" />
                Amaze Property Management
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight"
              >
                Premium{" "}
                <span className="gradient-text">Property</span>
                <br />
                Management
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="text-lg md:text-xl text-white/50 max-w-lg mt-6 leading-relaxed"
              >
                Comprehensive integrated property management solutions with 15000+ professionals, serving 200+ clients PAN INDIA.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="flex flex-col sm:flex-row items-start gap-4 mt-10"
              >
                <Button variant="gradient" size="lg" href="/about">
                  Get Started
                  <span className="text-lg">→</span>
                </Button>
                <Button variant="outline" size="lg" href="/contact">
                  Contact Us
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10"
              >
                {[
                  { value: "15000+", label: "Workforce" },
                  { value: "200+", label: "Clients" },
                  { value: "20M+", label: "Sq.ft Managed" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <span className="block text-2xl font-bold gradient-text">{stat.value}</span>
                    <span className="text-xs text-white/40 uppercase tracking-wider mt-1">{stat.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="hidden lg:flex items-center justify-center"
              style={{ x: springX, y: springY }}
            >
              <div className="relative w-full max-w-lg aspect-square">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 blur-2xl" />
                <div className="relative w-full h-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden flex items-center justify-center">
                  <div className="text-center p-12">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center mb-6 shadow-2xl shadow-gold/30">
                      <span className="text-white text-3xl ml-1">▶</span>
                    </div>
                    <p className="text-white/60 text-sm">Your Trusted Property Partner</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center">
            <motion.div className="w-1 h-2 bg-gold rounded-full mt-2" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
