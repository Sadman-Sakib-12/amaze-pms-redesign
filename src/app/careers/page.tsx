"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

const positions = [
  { title: "Security Personnel", type: "Full-time", location: "Multiple Locations" },
  { title: "Housekeeping Supervisor", type: "Full-time", location: "Hyderabad" },
  { title: "Technical Support Engineer", type: "Full-time", location: "Bengaluru" },
  { title: "Landscaping Specialist", type: "Contract", location: "Chennai" },
  { title: "Help Desk Executive", type: "Full-time", location: "Hyderabad" },
];

export default function CareersPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Careers" title="Join Our Team" light />
          <p className="text-white/60 max-w-2xl mx-auto">
            Be part of India&apos;s leading property management company with 15000+ professionals.
          </p>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeading subtitle="Open Positions" title="Current Openings" center={false} />
          <div className="space-y-4">
            {positions.map((pos, i) => (
              <GlassCard key={i} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-navy">{pos.title}</h3>
                  <div className="flex gap-4 mt-1 text-sm text-gray-500">
                    <span>{pos.type}</span>
                    <span>{pos.location}</span>
                  </div>
                </div>
                <Button variant="outline">Apply Now</Button>
              </GlassCard>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-500 mb-4">Don&apos;t see a matching position?</p>
            <Button href="/contact">Send Us Your Resume</Button>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
