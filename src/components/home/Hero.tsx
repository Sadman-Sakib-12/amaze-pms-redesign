"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Button from "@/components/ui/Button";
import { ChevronLeftIcon, ChevronRightIcon } from "@/lib/icons";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80",
    tagline: "Amaze Property Management",
    title: <>Premium <span className="gradient-text">Property</span><br />Management</>,
    desc: "Comprehensive integrated property management solutions with 15000+ professionals, serving 200+ clients PAN INDIA.",
    cta: { label: "Get Started", href: "/about" },
    cta2: { label: "Contact Us", href: "/contact" },
    stats: [
      { value: "15000+", label: "Workforce" },
      { value: "200+", label: "Clients" },
      { value: "20M+", label: "Sq.ft Managed" },
    ],
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80",
    tagline: "End-to-End Solutions",
    title: <>Comprehensive<br /><span className="gradient-text">Services</span> Suite</>,
    desc: "From security and housekeeping to technical maintenance and landscaping — we handle every aspect of property management in-house.",
    cta: { label: "Explore Services", href: "/services" },
    cta2: { label: "Know More", href: "/our-strength" },
    stats: [
      { value: "10+", label: "Service Verticals" },
      { value: "100%", label: "In-house Delivery" },
      { value: "24/7", label: "Support" },
    ],
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
    tagline: "Our Reach",
    title: <><span className="gradient-text">PAN India</span><br />Presence</>,
    desc: "Operations across Telangana, Andhra Pradesh, Karnataka, Tamilnadu, Odisha and more. Trusted by leading organizations nationwide.",
    cta: { label: "Our Clients", href: "/our-clients" },
    cta2: { label: "Contact Us", href: "/contact" },
    stats: [
      { value: "5+", label: "States Covered" },
      { value: "200+", label: "Happy Clients" },
      { value: "PAN INDIA", label: "Operations" },
    ],
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
    tagline: "Trust & Excellence",
    title: <>25+ Years of<br /><span className="gradient-text">Excellence</span></>,
    desc: "Founded in 2001 by a veteran from the Indian Navy. A legacy of trust, quality, and unwavering commitment to property management.",
    cta: { label: "About Us", href: "/about" },
    cta2: { label: "Contact Us", href: "/contact" },
    stats: [
      { value: "25+", label: "Years Experience" },
      { value: "15000+", label: "Professionals" },
      { value: "20M+", label: "Sq.ft Managed" },
    ],
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  const slide = slides[current];

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-navy"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/60" />

      <div className="absolute inset-0 gold-dot-pattern opacity-20" />
      <div className="absolute inset-0 noise-overlay" />

      <AnimatePresence mode="wait">
        <motion.div
          key={`content-${slide.id}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="relative z-10 w-full"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="min-h-screen pt-24 pb-16 max-w-3xl">
              <div>
                <span className="inline-flex items-center gap-3 text-gold text-xs font-bold uppercase tracking-[0.3em] mb-6">
                  <span className="h-px w-10 bg-gold/60" />
                  {slide.tagline}
                </span>

                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight text-balance">
                  {slide.title}
                </h1>

                <p className="text-lg md:text-xl text-white/60 max-w-lg mt-6 leading-relaxed">
                  {slide.desc}
                </p>

                <div className="flex flex-col sm:flex-row items-start gap-4 mt-10">
                  <Button variant="gradient" size="lg" href={slide.cta.href} rightIcon={<span className="text-lg">→</span>}>
                    {slide.cta.label}
                  </Button>
                  <Button variant="outline" size="lg" href={slide.cta2.href}>
                    {slide.cta2.label}
                  </Button>
                </div>

                <div className="flex items-center gap-0 mt-12 pt-8 border-t border-white/10">
                  {slide.stats.map((stat, i) => (
                    <div key={stat.label} className="flex items-center">
                      {i > 0 && <div className="h-10 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent mx-8" />}
                      <div>
                        <span className="block text-2xl font-bold gradient-text tabular-nums">{stat.value}</span>
                        <span className="text-[10px] text-white/50 uppercase tracking-[0.2em] mt-0.5 block">{stat.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
        <button
          onClick={prev}
          className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 hover:bg-gold/10 transition-all duration-300"
          aria-label="Previous slide"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-sm transition-all duration-500 ${
                i === current
                  ? "w-8 h-2.5 bg-gold shadow-sm shadow-gold/30"
                  : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 hover:bg-gold/10 transition-all duration-300"
          aria-label="Next slide"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
