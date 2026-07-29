"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const clients = [
  "Cyber Pearl", "Lanco Hills", "Phoenix Palladium", "My Home Bhooja",
  "Prestige Group", "Raheja Mindspace", "DLF Cybercity", "Mantri Synergy",
  "HITEC City", "Brigade Gateway", "Embassy Springs", "Inorbit Mall",
  "Apollo Hospitals", "Salarpuria Sattva",
];

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export default function ClientCarousel() {
  return (
    <AnimatedSection className="py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,160,74,0.03),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          subtitle="Trusted Partners"
          title="Trusted by 200+ Partners"
          description="Serving leading organizations across India with excellence."
        />
        <div className="relative overflow-hidden py-8">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
            className="flex gap-5 w-max"
          >
            {[...clients, ...clients].map((client, i) => (
              <div
                key={i}
                className="w-36 h-20 rounded-xl bg-white border border-gray-100 premium-shadow flex items-center justify-center shrink-0 hover:border-gold/30 hover:premium-shadow-gold transition-all duration-300 group"
              >
                <span className="w-10 h-10 rounded-lg bg-gold-subtle flex items-center justify-center text-gold text-xs font-bold group-hover:bg-gold group-hover:text-white transition-all duration-300">
                  {getInitials(client)}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
