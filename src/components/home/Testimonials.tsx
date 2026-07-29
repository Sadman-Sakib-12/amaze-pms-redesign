"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <AnimatedSection className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <SectionHeading subtitle="Testimonials" title="What Our Clients Say" />
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="bg-white p-10 rounded-2xl shadow-lg"
          >
            <span className="text-5xl text-gold block mb-4">"</span>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">{testimonials[current].text}</p>
            <p className="font-semibold text-navy">{testimonials[current].name}</p>
            <p className="text-sm text-gray-400">{testimonials[current].role}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-gray-300"}`} aria-label={`Testimonial ${i + 1}`} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
