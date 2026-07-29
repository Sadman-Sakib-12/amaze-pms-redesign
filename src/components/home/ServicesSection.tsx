"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const services = [
  { title: "Security Services", icon: "🛡️" },
  { title: "House Keeping Services", icon: "🧹" },
  { title: "Technical Services", icon: "⚙️" },
  { title: "Landscaping Services", icon: "🌿" },
  { title: "Pest Control Services", icon: "🐜" },
  { title: "Help Desk Management", icon: "🎧" },
  { title: "Parking Management", icon: "🅿️" },
  { title: "Deep Cleaning Services", icon: "✨" },
];

export default function ServicesSection() {
  return (
    <AnimatedSection className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading subtitle="What We Offer" title="Our Services" description="Comprehensive property management solutions tailored to your needs." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <GlassCard className="p-6 text-center group cursor-pointer">
                <span className="text-4xl block mb-4">{service.icon}</span>
                <h3 className="text-lg font-semibold text-navy group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
