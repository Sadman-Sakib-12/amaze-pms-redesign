"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

const clients = [
  { name: "Cyber Pearl", industry: "IT Park" },
  { name: "Lanco Hills", industry: "Residential" },
  { name: "Phoenix Palladium", industry: "Retail Mall" },
  { name: "My Home Bhooja", industry: "Residential" },
  { name: "Prestige Group", industry: "Real Estate" },
  { name: "Raheja Mindspace", industry: "IT Park" },
  { name: "DLF Cybercity", industry: "IT Park" },
  { name: "Mantri Synergy", industry: "Commercial" },
  { name: "HITEC City Tower", industry: "Corporate" },
  { name: "Brigade Gateway", industry: "Mixed Use" },
  { name: "Embassy Springs", industry: "Residential" },
  { name: "Inorbit Mall", industry: "Retail Mall" },
  { name: "Apollo Hospitals", industry: "Healthcare" },
  { name: "IKEA Hyderabad", industry: "Retail" },
  { name: "Salarpuria Sattva", industry: "Commercial" },
  { name: "Godrej Properties", industry: "Real Estate" },
  { name: "Ramky One North", industry: "IT Park" },
  { name: "Shobha City", industry: "Residential" },
  { name: "L&T Infocity", industry: "IT Park" },
  { name: "NCC Urban", industry: "Residential" },
];

const industries = ["All", "IT Park", "Residential", "Commercial", "Retail Mall", "Healthcare"];

export default function OurClientsPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-140 h-140 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-100 h-100 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Our Clients" title="Trusted by 200+ valued partners" light />
          <p className="text-white/50 max-w-2xl mx-auto">
            From corporate IT parks to premium residential communities — India&apos;s leading brands trust Amaze PMS.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-navy-light border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            {[
              { value: "200+", label: "Clients Served" },
              { value: "12+", label: "Industry Sectors" },
              { value: "PAN India", label: "Coverage" },
            ].map((s) => (
              <div key={s.label} className="text-center py-2">
                <span className="block text-2xl md:text-3xl font-bold text-gold">{s.value}</span>
                <span className="text-xs text-white/40 uppercase tracking-wider mt-1 block">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading subtitle="Portfolio" title="Our Client Portfolio" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {clients.map((client, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative bg-white border border-gray-100 rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2 shadow-sm hover:shadow-xl hover:shadow-gold/10 hover:border-gold/20 transition-all duration-400 cursor-default"
              >
                {/* Logo placeholder with initials */}
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-navy to-navy-light flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-gold font-bold text-sm">
                    {client.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                </div>
                <h3 className="text-xs font-semibold text-navy leading-tight group-hover:text-gold transition-colors duration-300">
                  {client.name}
                </h3>
                <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
                  {client.industry}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center text-gray-400 text-sm mt-12"
          >
            + Many more prestigious clients across India
          </motion.p>
        </div>
      </AnimatedSection>

      {/* Industries we serve */}
      <AnimatedSection className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeading subtitle="Sectors" title="Industries We Serve" />
          <div className="flex flex-wrap justify-center gap-3">
            {industries.slice(1).concat(["Educational Institutions", "Manufacturing", "Pharma", "Warehouses", "Hospitality", "Infrastructure"]).map((ind, i) => (
              <motion.span
                key={ind}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-medium hover:bg-gold hover:text-navy transition-all duration-300 cursor-default"
              >
                {ind}
              </motion.span>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
