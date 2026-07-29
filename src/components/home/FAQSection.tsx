"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/data";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <AnimatedSection className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,160,74,0.03),transparent_50%)]" />
      <div className="max-w-3xl mx-auto px-4 relative z-10">
        <SectionHeading subtitle="FAQ" title="Frequently Asked Questions" ornament="diamond" />
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === i
                  ? "border-gold/30 bg-white shadow-lg shadow-gold/5"
                  : "border-gray-100 bg-white hover:border-gray-200 premium-shadow"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center p-6 text-left gap-4"
              >
                <div className="flex items-start gap-4">
                  {openIndex === i && (
                    <span className="w-0.5 h-6 bg-gold rounded shrink-0 mt-1" />
                  )}
                  <span className={`font-semibold text-sm leading-relaxed transition-colors ${
                    openIndex === i ? "text-navy" : "text-navy/80"
                  }`}>
                    {faq.q}
                  </span>
                </div>
                <span className={`relative w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                  openIndex === i ? "bg-gold" : "bg-gray-100"
                }`}>
                  <motion.span
                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={`text-sm font-bold leading-none ${
                      openIndex === i ? "text-navy" : "text-gray-400"
                    }`}
                  >
                    +
                  </motion.span>
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 pl-10 text-gray-500 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
