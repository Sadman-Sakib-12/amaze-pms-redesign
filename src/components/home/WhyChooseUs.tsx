"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { CheckIcon } from "@/lib/icons";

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
    <AnimatedSection className="py-28 bg-navy relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-gold/5 rounded-full blur-3xl" />
      </div>
      <div className="absolute inset-0 gold-dot-pattern opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Why Choose Us"
          title="Built Different. Built Better."
          description="We deliver excellence through comprehensive property management solutions."
          light
          ornament="diamond"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className="group flex items-start gap-4 p-5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] hover:border-gold/20 transition-all duration-300"
            >
              <div className="w-7 h-7 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-gold/20 group-hover:scale-110 transition-all duration-300">
                <CheckIcon className="w-3.5 h-3.5 text-gold" />
              </div>
              <p className="text-white/65 group-hover:text-white/90 text-sm leading-relaxed transition-colors">
                {reason}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
