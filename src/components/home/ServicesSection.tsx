"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";
import { serviceIcons } from "@/lib/icons";
import type { ComponentType } from "react";

const iconMap = serviceIcons as Record<string, ComponentType<{ className?: string }>>;

export default function ServicesSection() {
  return (
    <AnimatedSection className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(201,160,74,0.04),transparent_50%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          subtitle="What We Offer"
          title="Comprehensive Services"
          description="End-to-end property management solutions designed for excellence."
          ornament="diamond"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {services.map((service, i) => {
            const IconComp = iconMap[service.iconKey];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.06, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ y: -12, transition: { duration: 0.3, ease: "easeOut" } }}
                className="group relative p-6 rounded-2xl bg-white border border-gray-100 premium-shadow hover:premium-shadow-gold hover:border-gold/30 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gold/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 right-0 w-12 h-12 rounded-tr-2xl bg-gradient-to-bl from-gold/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gold-subtle flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500 group-hover:shadow-lg group-hover:shadow-gold/20">
                    {IconComp && <IconComp className="w-5 h-5" />}
                  </div>
                  <div className="absolute inset-0 rounded-xl bg-gold/5 blur-lg -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <h3 className="text-sm font-bold text-navy group-hover:text-gold transition-colors duration-300 relative leading-snug">
                  {service.title}
                </h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed relative">
                  {service.desc}
                </p>

                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-2xl" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
