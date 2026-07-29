"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { motion } from "framer-motion";

const regions = ["Regional Internal recruitment team", "Andhra Pradesh", "Karnataka, UP, Bihar, Jharkhand", "Tamil Nadu", "Telangana", "District Employment offices – Job Mela", "Reference from existing employees", "North East & Odisha"];

const trainingCategories = [
  { title: "Security", items: ["Post & Site Instruction", "Gate House Operations", "Patrolling", "Incident Management", "Visitors & Vendor Management", "Material Movement", "Command Control Centre", "Fire & Safety", "Traffic & Parking Management", "Peripheral Protection", "Key Management", "Work Place Safety"] },
  { title: "MEP", items: ["Grooming Standards", "Do's & Dont's", "Work Place Safety", "EHS Policy", "POSH", "Shutdown Operations", "Process and Audits", "Planned Preventive Maintenance", "Risk Audits", "Inventory Control", "Work Permit and LOTO"] },
  { title: "House Keeping", items: ["Grooming Standards", "Communication Skills", "Behavioural Approach", "Usage of Chemicals", "Usage of Machinery", "POSH", "Do's & Dont's", "EHS Policy", "Reporting System", "IPC Section", "Work Place Safety"] },
];

const auditTypes = ["Security Audit", "Engineering Audit", "Soft Services Audit", "EHS Audit", "Safety Audit", "Risk Audit", "Inventory Audit", "Process Audit", "AMC Tracking & Negotiations", "Energy & Sustainability Audit", "Compliance Audit", "Revenue Generation", "Any other Audit required time to time"];

const stages = [
  { title: "Stage 1", items: ["Getting connected with the client", "Understanding the client requirement", "Site Survey & studying the existing processes", "Submission of service & commercial proposal"] },
  { title: "Stage 2", items: ["Contract confirmation by the client", "Resource planning, recruitment & training", "Preparation of site specific SOPs", "Finalizing the service agreement"] },
  { title: "Stage 3", items: ["Deployment of Transition team", "Parallel deployment & Induction", "Taking over from the existing service provider", "Supervision and coordination by Ops team", "Close monitoring by the operations team", "Review of processes", "Site specific training", "Feedback & suggestions from client"] },
];

export default function RecruitmentsPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Recruitments & Training" title="Recruitment Strategy" light />
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading subtitle="Man Power Sourcing" title="Regional Recruitment" center={false} />
              <div className="flex flex-wrap gap-3 mt-6">
                {regions.map((r, i) => (
                  <motion.span key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="px-4 py-2 rounded-full bg-gray-100 text-sm text-navy border border-gray-200">{r}</motion.span>
                ))}
              </div>
            </div>
            <div>
              <SectionHeading subtitle="Background Verification" title="In-house Verification" center={false} />
              <GlassCard className="p-6" hover={false}>
                <p className="text-gray-600 text-sm leading-relaxed">Antecedent verification will be carried out by our in-house background check team in the supervision of a retired police officer.</p>
              </GlassCard>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading subtitle="Training" title="Skill Development" />
          <p className="text-center text-gray-500 mb-10">Affiliated with National Skill Development Corporation of India. Well Qualified and Experienced Trainers with facilities at Corporate Office and Branch Offices.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trainingCategories.map((cat, i) => (
              <motion.div key={cat.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard className="p-6 h-full">
                  <h3 className="text-lg font-semibold text-navy mb-4">{cat.title}</h3>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="text-gold">✦</span> {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading subtitle="Audits" title="Audit Framework" description="MMR | QBR | BI-ANNUAL | ANNUAL" />
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {auditTypes.map((audit, i) => (
              <motion.span key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }} className="px-5 py-3 rounded-xl bg-navy text-white text-sm font-medium">{audit}</motion.span>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading subtitle="Approach" title="Functional Approach" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stages.map((stage, i) => (
              <motion.div key={stage.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard className="p-6 h-full">
                  <span className="text-sm font-bold text-gold uppercase tracking-wider">{stage.title}</span>
                  <ul className="mt-4 space-y-3">
                    {stage.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-gold mt-0.5 shrink-0">▸</span> {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
