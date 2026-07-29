"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

const icons = ["🛡️", "🧹", "⚙️", "🌿", "🐜", "🎧", "🅿️", "✨", "🏊", "💧"];

export default function ServicesSection() {
  return (
    <AnimatedSection className="py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          subtitle="What We Offer"
          title="Comprehensive Services"
          description="End-to-end property management solutions designed for excellence."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gold/10 hover:border-gold/20 transition-all duration-500 cursor-pointer"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gold/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="text-3xl block mb-4 relative">{icons[i]}</span>
              <h3 className="text-sm font-bold text-navy group-hover:text-gold transition-colors duration-300 relative leading-snug">
                {service.title}
              </h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed relative">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
