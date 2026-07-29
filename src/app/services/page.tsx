"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";
import { FiShield, FiStar, FiSettings, FiSun, FiTarget, FiHeadphones, FiNavigation, FiZap, FiDroplet } from "react-icons/fi";

const services = [
  {
    title: "Security Services",
    icon: FiShield,
    color: "from-blue-500/10 to-blue-600/5",
    border: "hover:border-blue-200",
    desc: "Comprehensive security solutions with trained professionals protecting your property 24/7. Includes gate management, patrolling, CCTV surveillance, visitor management, and emergency response.",
    features: ["24/7 Security Personnel", "CCTV Surveillance", "Access Control", "Visitor Management", "Emergency Response"],
  },
  {
    title: "House Keeping Services",
    icon: FiStar,
    color: "from-green-500/10 to-green-600/5",
    border: "hover:border-green-200",
    desc: "Professional cleaning and maintenance keeping your premises spotless and hygienic. We use eco-friendly products and advanced machinery for superior results.",
    features: ["Daily Cleaning", "Sanitization", "Waste Management", "Eco-friendly Products", "Trained Supervisors"],
  },
  {
    title: "Technical / MEP Services",
    icon: FiSettings,
    color: "from-orange-500/10 to-orange-600/5",
    border: "hover:border-orange-200",
    desc: "Mechanical, Electrical, and Plumbing maintenance ensuring all systems operate at peak performance with minimal downtime.",
    features: ["Preventive Maintenance", "Electrical Systems", "Plumbing & HVAC", "AMC Tracking", "Shutdown Operations"],
  },
  {
    title: "Landscaping Services",
    icon: FiSun,
    color: "from-emerald-500/10 to-emerald-600/5",
    border: "hover:border-emerald-200",
    desc: "Beautiful garden design and maintenance creating lush green spaces that enhance the aesthetic and value of your property.",
    features: ["Lawn Maintenance", "Plant Care", "Garden Design", "Irrigation Systems", "Seasonal Planting"],
  },
  {
    title: "Pest Control Services",
    icon: FiTarget,
    color: "from-red-500/10 to-red-600/5",
    border: "hover:border-red-200",
    desc: "Effective pest management solutions using safe, approved chemicals to keep your environment healthy and pest-free.",
    features: ["Regular Inspections", "Safe Chemicals", "Preventive Treatment", "Rodent Control", "Annual Contracts"],
  },
  {
    title: "Help Desk Management",
    icon: FiHeadphones,
    color: "from-purple-500/10 to-purple-600/5",
    border: "hover:border-purple-200",
    desc: "Dedicated help desk support ensuring prompt resolution of all property management queries and maintenance requests.",
    features: ["24/7 Helpline", "Ticket Management", "SLA Tracking", "Multi-channel Support", "Escalation Matrix"],
  },
  {
    title: "Parking Management",
    icon: FiNavigation,
    color: "from-slate-500/10 to-slate-600/5",
    border: "hover:border-slate-200",
    desc: "Efficient parking space management with modern systems to optimize utilization, improve security, and enhance user experience.",
    features: ["Valet Services", "Digital Tracking", "Security Monitoring", "Space Optimization", "Traffic Management"],
  },
  {
    title: "Deep Cleaning Services",
    icon: FiZap,
    color: "from-cyan-500/10 to-cyan-600/5",
    border: "hover:border-cyan-200",
    desc: "Thorough deep cleaning for residential and commercial properties — removing grime, pathogens, and restoring freshness.",
    features: ["High-pressure Cleaning", "Façade Washing", "Carpet Shampooing", "Post-construction", "Industrial Cleaning"],
  },
  {
    title: "Swimming Pool Maintenance",
    icon: FiDroplet,
    color: "from-sky-500/10 to-sky-600/5",
    border: "hover:border-sky-200",
    desc: "Complete pool care including cleaning, chemical balancing, equipment maintenance, and safety compliance for crystal-clear water.",
    features: ["Chemical Balancing", "Filter Cleaning", "Equipment Checks", "Safety Standards", "Water Quality Testing"],
  },
  {
    title: "STP & WTP Management",
    icon: FiDroplet,
    color: "from-teal-500/10 to-teal-600/5",
    border: "hover:border-teal-200",
    desc: "Sewage Treatment Plant and Water Treatment Plant operations and maintenance, ensuring compliance with environmental norms.",
    features: ["Plant Operations", "Compliance Reports", "Quality Monitoring", "Preventive Maintenance", "Operator Training"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-160 h-160 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-120 h-120 bg-gold/4 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="What We Offer" title="Our Services" light />
          <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
            Comprehensive integrated property management services — all delivered in-house for consistent quality and accountability.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <AnimatedSection className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 4) * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className={`group relative bg-white rounded-2xl border border-gray-100 ${service.border} p-8 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-all duration-400 overflow-hidden`}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-navy/5 group-hover:bg-navy/10 flex items-center justify-center text-2xl shrink-0 transition-colors duration-300">
                      <service.icon className="w-6 h-6 text-navy/60 group-hover:text-navy" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-navy group-hover:text-navy transition-colors">{service.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed mt-1">{service.desc}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                    {service.features.map((f) => (
                      <span
                        key={f}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-50 border border-gray-100 text-xs text-gray-500 group-hover:bg-white transition-colors"
                      >
                        <span className="text-gold text-[10px]">✦</span>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <section className="py-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-160 h-160 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gold/30 to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Need a <span className="gradient-text">custom solution</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 mb-8"
          >
            All our services are inhouse and tailored to your property needs. Talk to our team today.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Button variant="gradient" size="lg" href="/contact">
              Get a Free Quote →
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
