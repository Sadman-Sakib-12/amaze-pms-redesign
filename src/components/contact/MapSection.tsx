"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";

export default function MapSection() {
  return (
    <AnimatedSection className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d78.3!3d17.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzAwLjAiTiA3OMKwMTgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Amaze PMS Office Location"
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
