"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { motion } from "framer-motion";

const segments = ["Commercial and IT Parks", "Corporate Offices", "Educational Institutions", "Residential Communities", "Hotels and Hospitals", "Industries", "Infrastructure and Construction Sites", "Malls, Multiplex's and Retail Stores", "Manufacturing Units", "Special Events", "Ware Houses", "Pharma"];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="About Us" title="Amaze Property Management Solutions Pvt Ltd" light />
          <p className="text-white/60 max-w-3xl mx-auto text-lg leading-relaxed">
            A Property Management division of ACTION GROUP of Companies founded in 2001
            by Mr. Subhani Abdul, providing PAN INDIA property management solutions.
          </p>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { value: "15000+", label: "Strong Work Force" },
              { value: "200+", label: "Happy Clients" },
              { value: "20M+", label: "Sq.ft Managed" },
              { value: "PAN INDIA", label: "Presence" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center"
              >
                <span className="text-4xl font-bold text-gold">{stat.value}</span>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeading subtitle="Our Story" title="Who We Are" center={false} />
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>Amaze PMS Pvt Ltd (AMAZE) is a Property Management division of ACTION GROUP of Companies founded in the year 2001 by Mr. Subhani Abdul a veteran from the Indian Navy, a Certified Security Practitioner, and a renowned name in the Service Industry.</p>
            <p>Amaze has its Head Quarters in Cyberabad, Telangana - INDIA, providing Property Management Solutions PAN INDIA, partnering with leading clientele with 15000+ strong strength of professionals.</p>
            <p>We specialize in offering comprehensive integrated Property Management Services such as Housekeeping, MEP (Mechanical, Electrical, Plumbing), Security, Pest Control, Gardening, STP & WTP, Parking, Swimming Pool Maintenance, office support services, deep cleaning services etc all these services are inhouse.</p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading subtitle="Our Values" title="Mission | Vision | Values" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-8">
              <h3 className="text-xl font-bold text-navy mb-4">Our Mission</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Our Mission is to be a leading provider of comprehensive property management solutions in the PAN INDIA. We are committed to delivering exceptional services that exceed our clients expectations, while prioritizing technology, sustainability, and the well being of our employees.</p>
            </GlassCard>
            <GlassCard className="p-8">
              <h3 className="text-xl font-bold text-navy mb-4">Our Vision</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Our Vision is to transform the property management industry by setting new standards of excellence and innovation. We strive to be recognized for reliable, cost effective, and sustainable property management services. (ATHMA NIRBHAR BHARATH).</p>
            </GlassCard>
            <GlassCard className="p-8">
              <h3 className="text-xl font-bold text-navy mb-4">Our Values</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Our Core Values include respect, integrity, excellence, sustainability, and customer focus. We are committed to conducting business with the highest ethical standards, delivering excellence in all aspects of our work.</p>
            </GlassCard>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading subtitle="Segments We Cater To" title="Industries We Serve" />
          <div className="flex flex-wrap justify-center gap-3">
            {segments.map((seg, i) => (
              <motion.span key={seg} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="px-5 py-3 rounded-xl bg-navy text-white text-sm font-medium">{seg}</motion.span>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
