"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function AboutPreview() {
  return (
    <AnimatedSection className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,168,83,0.06),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SectionHeading subtitle="About Us" title="Amaze PMS Pvt Ltd" center={false} />
            <p className="text-gray-600 leading-relaxed mb-8 text-[15px]">
              Amaze PMS Pvt Ltd is a Property Management division of ACTION GROUP of Companies
              founded in the year 2001 by Mr. Subhani Abdul — a veteran from the Indian Navy
              and a Certified Security Practitioner.
            </p>
            <div className="flex flex-wrap gap-8 mb-10">
              {[
                { value: "15000+", desc: "Work Force" },
                { value: "200+", desc: "Clients" },
                { value: "PAN INDIA", desc: "Presence" },
              ].map((stat) => (
                <div key={stat.desc} className="relative">
                  <span className="block text-3xl font-bold gradient-text">{stat.value}</span>
                  <span className="text-xs text-gray-400 uppercase tracking-wider mt-1 block">{stat.desc}</span>
                </div>
              ))}
            </div>
            <Button variant="gradient" href="/about">
              Know More
              <span className="text-lg">→</span>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-navy to-navy-light border border-white/10 shadow-2xl flex items-center justify-center group cursor-pointer">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(212,168,83,0.1),transparent_60%)]" />
              <div className="text-center p-8 relative z-10">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center mb-4 shadow-2xl shadow-gold/30 group-hover:scale-110 transition-transform duration-500">
                  <span className="text-white text-3xl ml-1">▶</span>
                </div>
                <p className="text-white/50 text-sm">Watch our story</p>
              </div>
              <div className="absolute inset-0 border border-white/5 rounded-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
