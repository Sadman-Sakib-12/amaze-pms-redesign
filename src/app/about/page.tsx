"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";
import { FiUsers, FiHome, FiHeart, FiTarget, FiStar, FiHexagon } from "react-icons/fi";

const stats = [
  { value: "15000+", label: "Strong Work Force", icon: FiUsers },
  { value: "200+", label: "Happy Clients", icon: FiHeart },
  { value: "20M+", label: "Sq.ft Managed", icon: FiHome },
  { value: "25+", label: "Years Experience", icon: FiStar },
];

const segments = [
  "Commercial & IT Parks",
  "Corporate Offices",
  "Educational Institutions",
  "Residential Communities",
  "Hotels & Hospitals",
  "Industries",
  "Infrastructure & Construction",
  "Malls & Multiplexes",
  "Manufacturing Units",
  "Special Events",
  "Warehouses",
  "Pharma",
];

const values = [
  {
    title: "Our Mission",
    icon: FiTarget,
    desc: "To be a leading provider of comprehensive property management solutions across PAN INDIA, delivering exceptional services that exceed client expectations while prioritizing technology, sustainability, and employee well-being.",
  },
  {
    title: "Our Vision",
    icon: FiStar,
    desc: "To transform the property management industry by setting new standards of excellence and innovation — recognized for reliable, cost-effective, and sustainable services. (ATHMA NIRBHAR BHARATH).",
  },
  {
    title: "Our Values",
    icon: FiHexagon,
    desc: "Respect, Integrity, Excellence, Sustainability, and Customer Focus. We conduct business with the highest ethical standards, delivering excellence in every aspect of our work.",
  },
];

const milestones = [
  { year: "2001", event: "Founded by Mr. Subhani Abdul, a veteran of the Indian Navy" },
  { year: "2005", event: "Expanded operations to Andhra Pradesh & Karnataka" },
  { year: "2010", event: "Crossed 5000+ workforce milestone" },
  { year: "2015", event: "Launched STP/WTP & Swimming Pool Management services" },
  { year: "2018", event: "PAN India operations with 100+ clients" },
  { year: "2024", event: "15000+ workforce, 200+ clients, 20M+ sq.ft under management" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-160 h-160 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-120 h-120 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,83,0.04),transparent_60%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 text-gold text-xs font-bold uppercase tracking-[0.25em] mb-6"
          >
            <span className="h-px w-8 bg-gold/60" />
            About Us
            <span className="h-px w-8 bg-gold/60" />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto"
          >
            Amaze Property <span className="gradient-text">Management Solutions</span> Pvt Ltd
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/50 max-w-2xl mx-auto mt-6 text-lg leading-relaxed"
          >
            A Property Management division of ACTION GROUP of Companies — providing comprehensive PAN INDIA property management solutions since 2001.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-light border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/10 flex items-center justify-center text-2xl mb-3 group-hover:bg-gold/20 transition-colors duration-300">
                  <stat.icon className="w-6 h-6 text-gold" />
                </div>
                <span className="block text-3xl md:text-4xl font-bold gradient-text">{stat.value}</span>
                <p className="text-white/40 text-xs uppercase tracking-wider mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading subtitle="Our Story" title="Who We Are" center={false} />
              <div className="space-y-4 text-gray-600 leading-relaxed text-[15px]">
                <p>
                  Amaze PMS Pvt Ltd (AMAZE) is a Property Management division of ACTION GROUP of Companies,
                  founded in the year 2001 by <strong className="text-navy">Mr. Subhani Abdul</strong> — a veteran from the Indian Navy,
                  a Certified Security Practitioner, and a renowned name in the Service Industry.
                </p>
                <p>
                  Amaze has its Head Quarters in Cyberabad, Telangana - INDIA, providing Property Management
                  Solutions PAN INDIA, partnering with leading clientele with <strong className="text-navy">15000+ strong professionals</strong>.
                </p>
                <p>
                  We specialize in offering comprehensive integrated Property Management Services including
                  Housekeeping, MEP (Mechanical, Electrical, Plumbing), Security, Pest Control, Gardening,
                  STP &amp; WTP, Parking, Swimming Pool Maintenance, and Deep Cleaning — all managed <strong className="text-navy">in-house</strong>.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="gradient" href="/contact">
                  Get in Touch →
                </Button>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3 className="text-lg font-bold text-navy mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-gold/50" />
                Our Journey
              </h3>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-linear-to-b from-gold/30 via-gold/20 to-transparent" />
                <div className="space-y-6">
                  {milestones.map((m, i) => (
                    <motion.div
                      key={m.year}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4 pl-10 relative"
                    >
                      <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-gold" />
                      </div>
                      <div>
                        <span className="text-gold text-sm font-bold">{m.year}</span>
                        <p className="text-gray-600 text-sm mt-0.5 leading-relaxed">{m.event}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Mission Vision Values */}
      <AnimatedSection className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading subtitle="Our Foundation" title="Mission · Vision · Values" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <GlassCard className="p-8 h-full bg-white border-gray-100">
                  <div className="w-14 h-14 rounded-2xl bg-navy flex items-center justify-center text-2xl mb-6">
                    <v.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-4">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Segments */}
      <AnimatedSection className="py-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-140 h-140 bg-gold/4 rounded-full blur-3xl" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gold/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4">
          <SectionHeading subtitle="Segments We Cater To" title="Industries We Serve" light />
          <div className="flex flex-wrap justify-center gap-3">
            {segments.map((seg, i) => (
              <motion.span
                key={seg}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.05 }}
                className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-gold hover:text-navy hover:border-gold transition-all duration-300 cursor-default"
              >
                {seg}
              </motion.span>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
