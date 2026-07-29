"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ArrowRightIcon, BuildingIcon } from "@/lib/icons";

export default function AboutPreview() {
  return (
    <AnimatedSection className="py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(201,160,74,0.04),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SectionHeading subtitle="About Us" title="Amaze PMS Pvt Ltd" center={false} ornament="dots" />
            <p className="text-gray-500 leading-relaxed mb-8 text-[15px]">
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
                  <span className="block text-3xl font-bold gradient-text tabular-nums">{stat.value}</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mt-1 block">{stat.desc}</span>
                </div>
              ))}
            </div>
            <Button variant="gradient" href="/about" rightIcon={<ArrowRightIcon />}>
              Know More
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden gradient-border group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(201,160,74,0.08),transparent_60%)]" />

              <div className="absolute top-3 left-3 w-12 h-12 border-t-2 border-l-2 border-gold/40 rounded-tl-xl" />
              <div className="absolute top-3 right-3 w-12 h-12 border-t-2 border-r-2 border-gold/40 rounded-tr-xl" />
              <div className="absolute bottom-3 left-3 w-12 h-12 border-b-2 border-l-2 border-gold/40 rounded-bl-xl" />
              <div className="absolute bottom-3 right-3 w-12 h-12 border-b-2 border-r-2 border-gold/40 rounded-br-xl" />

              <div className="absolute top-6 right-8 px-4 py-2 rounded-xl premium-glass-dark text-gold text-xs font-bold tracking-wider uppercase">
                Since 2001
              </div>

              <div className="absolute bottom-8 left-8 right-8 flex gap-3">
                <div className="px-4 py-2 rounded-xl premium-glass-dark text-white/70 text-xs">
                  15000+ Workforce
                </div>
                <div className="px-4 py-2 rounded-xl premium-glass-dark text-white/70 text-xs">
                  PAN India
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8 relative z-10">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-gold via-gold-light to-gold-dark flex items-center justify-center mb-4 shadow-2xl shadow-gold/30 group-hover:scale-110 transition-transform duration-500">
                    <BuildingIcon className="text-white w-8 h-8 drop-shadow-lg" />
                  </div>
                  <p className="text-white/40 text-sm tracking-wider uppercase">Amaze PMS</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
