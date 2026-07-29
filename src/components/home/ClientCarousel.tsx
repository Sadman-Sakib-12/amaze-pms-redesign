"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const clients = Array.from({ length: 12 }, (_, i) => `Client ${i + 1}`);

export default function ClientCarousel() {
  return (
    <AnimatedSection className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Trusted Partners"
          title="Trusted by 200+ valued partners around India"
        />
        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="flex gap-8 w-max"
          >
            {[...clients, ...clients].map((client, i) => (
              <div
                key={i}
                className="w-32 h-20 rounded-xl bg-gray-100 flex items-center justify-center shrink-0"
              >
                <span className="text-sm text-gray-400 font-medium">{client}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
