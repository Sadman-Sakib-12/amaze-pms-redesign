"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { motion } from "framer-motion";

const services = [
  { title: "Security Services", desc: "Comprehensive security solutions with trained professionals to protect your property 24/7.", icon: "🛡️" },
  { title: "House Keeping Services", desc: "Professional cleaning and maintenance services keeping your premises spotless.", icon: "🧹" },
  { title: "Technical Services", desc: "MEP services including mechanical, electrical, and plumbing maintenance.", icon: "⚙️" },
  { title: "Landscaping Services", desc: "Beautiful garden design and maintenance for your property.", icon: "🌿" },
  { title: "Pest Control Services", desc: "Effective pest management solutions for a healthy environment.", icon: "🐜" },
  { title: "Help Desk Management", desc: "Dedicated help desk support for all your property management queries.", icon: "🎧" },
  { title: "Parking Management", desc: "Efficient parking space management and security systems.", icon: "🅿️" },
  { title: "Deep Cleaning Services", desc: "Thorough deep cleaning services for residential and commercial properties.", icon: "✨" },
  { title: "Swimming Pool Maintenance", desc: "Complete pool care including cleaning, chemical balancing, and equipment maintenance.", icon: "🏊" },
  { title: "STP & WTP Management", desc: "Sewage Treatment Plant and Water Treatment Plant operations and maintenance.", icon: "💧" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="What We Offer" title="Our Services" light />
          <p className="text-white/60 max-w-3xl mx-auto">
            Comprehensive integrated property management services tailored to your needs.
          </p>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard className="p-6 h-full">
                  <span className="text-3xl block mb-4">{service.icon}</span>
                  <h3 className="text-xl font-semibold text-navy mb-2">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
