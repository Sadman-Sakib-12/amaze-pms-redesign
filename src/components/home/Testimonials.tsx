"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";
import { QuoteIcon } from "@/lib/icons";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <AnimatedSection className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(201,160,74,0.05),transparent_50%)]" />
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <SectionHeading subtitle="Testimonials" title="What Our Clients Say" ornament="diamond" />
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.97 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="relative bg-white p-12 md:p-16 rounded-3xl premium-shadow-lg border border-gray-100 text-center"
            >
              <div className="absolute -top-2 left-12 text-gold/10">
                <QuoteIcon className="w-16 h-16" />
              </div>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed italic relative z-10 mb-8 max-w-2xl mx-auto">
                {testimonials[current].text}
              </p>
              <div className="relative z-10">
                <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white font-bold text-sm mb-4 shadow-lg shadow-gold/20">
                  {testimonials[current].name.split(" ").map((n) => n[0]).join("")}
                </div>
                <p className="font-bold text-navy text-lg">{testimonials[current].name}</p>
                <p className="text-sm text-gray-400">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-sm transition-all duration-500 ${
                  i === current
                    ? "w-8 h-2.5 bg-gold shadow-sm shadow-gold/30"
                    : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
