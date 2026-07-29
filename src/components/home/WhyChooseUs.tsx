"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  "Managing an area of more than 20 million Sq.ft across different portfolios",
  "All services are Inhouse",
  "Availability of back up staff to take care of emergencies",
  "Yearly training calendar shared and conducted by Training Officer",
  "Risk Assessment of Equipment and its Operations",
  "Site specific SOP's & Checklists for all services",
  "Internal team audits and proposes site improvement plans",
  "Coordination & Supervision towards Annual Shutdown Maintenance",
  "Liaison with Government agencies",
  "EHS, Security, Technical, Fire & Safety audits",
  "AMC Tracking and Negotiations",
  "Staff Welfare: Insurance, rewards, compensation & more",
];

export default function WhyChooseUs() {
  return (
    <AnimatedSection className="py-24 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/30 rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Our Service Benefits"
          title="Why Choose Us"
          description="We deliver excellence through comprehensive property management solutions."
          light
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="flex items-start gap-3 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <span className="text-gold text-xl shrink-0 mt-0.5">✦</span>
              <p className="text-white/80 text-sm leading-relaxed">{reason}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
