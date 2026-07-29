"use client";

import { useState } from "react";
import { useForm } from "@formspree/react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import MapSection from "@/components/contact/MapSection";

export default function ContactPage() {
  const [state, handleSubmit] = useForm("your-formspree-id");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  const updateField = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (state.succeeded) {
    return (
      <section className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-navy mb-4">Thank You!</h2>
          <p className="text-gray-600">We&apos;ll get back to you shortly.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Contact Us" title="Get In Touch" light />
          <p className="text-white/60 max-w-2xl mx-auto">
            Have a question or need our services? Reach out to us.
          </p>
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading subtitle="Send a Message" title="Let's Talk" center={false} />
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={updateField}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={updateField}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={updateField}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={updateField}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
                />
                <Button type="submit" disabled={state.submitting}>
                  {state.submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            <div className="space-y-6">
              <SectionHeading subtitle="Our Office" title="Visit Us" center={false} />
              <GlassCard className="p-6 space-y-4" hover={false}>
                <div>
                  <h4 className="font-semibold text-navy">Address</h4>
                  <p className="text-gray-500 text-sm mt-1">
                    4th floor, High Mark Chambers, Khajaguda X road, Cyberabad, Hyderabad-500008
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">Phone</h4>
                  <a href="tel:+919100694137" className="text-gold text-sm mt-1 block hover:underline">
                    +91 9100694137
                  </a>
                </div>
                <div>
                  <h4 className="font-semibold text-navy">Email</h4>
                  <a href="mailto:Info@amazepms.com" className="text-gold text-sm mt-1 block hover:underline">
                    Info@amazepms.com
                  </a>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </AnimatedSection>
      <MapSection />
    </>
  );
}
