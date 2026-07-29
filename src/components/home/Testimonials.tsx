"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  { name: "Rajesh Kumar", role: "Facility Manager", text: "Amaze PMS has been handling our property management for over 3 years. Their professionalism and attention to detail is outstanding." },
  { name: "Priya Sharma", role: "HR Director", text: "The security and housekeeping services provided by Amaze are top-notch. Highly recommend their team." },
  { name: "Anil Reddy", role: "CEO, TechPark", text: "We've partnered with Amaze for all our maintenance needs. Their response time and service quality are exceptional." },
  { name: "Sneha Patel", role: "Operations Head", text: "From landscaping to pest control, Amaze does it all seamlessly. A true one-stop solution for property management." },
];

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
            <div>
              <p className="font-semibold text-navy">{testimonials[current].name}</p>
              <p className="text-sm text-gray-400">{testimonials[current].role}</p>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-gray-300"}`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
