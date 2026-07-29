"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

const clients = [
  "Client 1", "Client 2", "Client 3", "Client 4", "Client 5",
  "Client 6", "Client 7", "Client 8", "Client 9", "Client 10",
  "Client 11", "Client 12", "Client 13", "Client 14",
];

export default function OurClientsPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Our Clients" title="Trusted by 200+ valued partners" light />
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {clients.map((client, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="h-24 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center shadow-sm"
              >
                <span className="text-gray-400 text-sm font-medium">{client}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
