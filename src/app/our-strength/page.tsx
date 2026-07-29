"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { FiUsers, FiMapPin, FiHome, FiRefreshCw, FiBook, FiTool } from "react-icons/fi";

const strengths = [
  { title: "15000+ Workforce", desc: "A vast team of skilled professionals across India.", icon: FiUsers },
  { title: "PAN India Presence", desc: "Operations across Telangana, Andhra Pradesh, Karnataka, Tamilnadu, Odisha & more.", icon: FiMapPin },
  { title: "Inhouse Services", desc: "All services are managed inhouse ensuring quality control.", icon: FiHome },
  { title: "24/7 Support", desc: "Round the clock support and emergency response.", icon: FiRefreshCw },
  { title: "Trained Professionals", desc: "Yearly training calendar with certified trainers.", icon: FiBook },
  { title: "Advanced Equipment", desc: "State-of-the-art equipment for all service operations.", icon: FiTool },
];

export default function OurStrengthPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Our Strength" title="What Sets Us Apart" light />
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strengths.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold-subtle flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-xl font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
