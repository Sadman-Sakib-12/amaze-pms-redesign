"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const faqs = [
  { q: "What services does Amaze PMS offer?", a: "We offer comprehensive property management services including Security, Housekeeping, Technical Services, Landscaping, Pest Control, Help Desk Management, Parking Management, and Deep Cleaning." },
  { q: "Is Amaze PMS available across India?", a: "Yes, we have a PAN India presence with operations in Telangana, Andhra Pradesh, Karnataka, Tamilnadu, Odisha, and more." },
  { q: "How many clients do you serve?", a: "We are trusted by 200+ valued partners across various sectors including commercial, residential, and industrial properties." },
  { q: "Are all services managed in-house?", a: "Yes, all our services are managed in-house to ensure quality control, consistency, and quick response times." },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <AnimatedSection className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <SectionHeading subtitle="FAQ" title="Frequently Asked Questions" />
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center p-5 text-left font-medium text-navy hover:bg-gray-50 transition-colors"
              >
                {faq.q}
                <span className={`text-gold transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}>▼</span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
