"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function AboutPreview() {
  return (
    <AnimatedSection className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading subtitle="About Us" title="Amaze PMS Pvt Ltd" center={false} />
            <p className="text-gray-600 leading-relaxed mb-6">
              Amaze PMS Pvt Ltd (AMAZE) is a Property Management division of ACTION GROUP of Companies
              founded in the year 2001 by Mr. Subhani Abdul — a veteran from the Indian Navy,
              a Certified Security Practitioner, and a renowned name in the Service Industry.
            </p>
            <div className="flex flex-wrap gap-6 mb-8">
              {[
                { label: "15000+", desc: "Work Force" },
                { label: "200+", desc: "Clients" },
                { label: "PAN INDIA", desc: "Presence" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="block text-2xl font-bold text-gold">{stat.label}</span>
                  <span className="text-sm text-gray-500">{stat.desc}</span>
                </div>
              ))}
            </div>
            <Button href="/about">Know More About Us</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-gold/20 to-navy/20 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-20 h-20 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-4">
                  <span className="text-3xl">▶</span>
                </div>
                <p className="text-navy/60 text-sm">Watch our story</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
