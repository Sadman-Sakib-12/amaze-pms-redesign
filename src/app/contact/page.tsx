"use client";

import { useState, useRef } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import MapSection from "@/components/contact/MapSection";
import { motion, AnimatePresence } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiClock, FiCheck } from "react-icons/fi";

type FormStatus = "idle" | "submitting" | "success" | "error";

const contactInfo = [
  {
    icon: FiMapPin,
    label: "Address",
    value: "4th floor, High Mark Chambers, Khajaguda X road, Cyberabad, Hyderabad-500008",
    href: "https://maps.google.com/?q=Khajaguda+Hyderabad",
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: "+91 9100694137",
    href: "tel:+919100694137",
  },
  {
    icon: FiMail,
    label: "Email",
    value: "Info@amazepms.com",
    href: "mailto:Info@amazepms.com",
  },
  {
    icon: FiClock,
    label: "Working Hours",
    value: "Mon – Sat: 9:00 AM – 6:00 PM",
    href: null,
  },
];

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const formRef = useRef<HTMLFormElement>(null);

  const updateField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate API call — replace with your actual endpoint or Formspree ID
    await new Promise((res) => setTimeout(res, 1500));
    setStatus("success");
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    formRef.current?.reset();
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all duration-300 text-sm bg-white placeholder:text-gray-400";

  return (
    <>
      <section className="pt-32 pb-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-140 h-140 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-100 h-100 bg-gold/4 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Contact Us" title="Get In Touch" light />
          <p className="text-white/50 max-w-2xl mx-auto">
            Have a question or need our services? Our team is ready to help you.
          </p>
        </div>
      </section>

      {/* Contact cards row */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {info.href ? (
                  <a
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex flex-col gap-2 p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:border-gold/30 hover:bg-gold/5 hover:shadow-lg hover:shadow-gold/10 transition-all duration-300"
                  >
                    <info.icon className="w-6 h-6 text-gold" />
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">{info.label}</span>
                    <span className="text-sm text-navy font-medium group-hover:text-gold transition-colors">{info.value}</span>
                  </a>
                ) : (
                  <div className="flex flex-col gap-2 p-5 rounded-2xl border border-gray-100 bg-gray-50">
                    <info.icon className="w-6 h-6 text-gold" />
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">{info.label}</span>
                    <span className="text-sm text-navy font-medium">{info.value}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <SectionHeading subtitle="Send a Message" title="Let's Talk" center={false} />

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-10 rounded-2xl bg-white border border-green-100 text-center shadow-lg"
                  >
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-green-50 flex items-center justify-center mb-4">
                      <FiCheck className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-navy mb-2">Message Sent!</h3>
                    <p className="text-gray-500 text-sm mb-6">
                      Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                    </p>
                    <Button variant="outline" onClick={() => setStatus("idle")}>
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5 ml-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={updateField}
                          required
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5 ml-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={updateField}
                          required
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5 ml-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone}
                          onChange={updateField}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5 ml-1">
                          Service Required
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={updateField}
                          className={`${inputClass} cursor-pointer`}
                        >
                          <option value="">Select a service</option>
                          <option>Security Services</option>
                          <option>House Keeping Services</option>
                          <option>Technical Services</option>
                          <option>Landscaping Services</option>
                          <option>Pest Control Services</option>
                          <option>Help Desk Management</option>
                          <option>Parking Management</option>
                          <option>Deep Cleaning Services</option>
                          <option>Swimming Pool Maintenance</option>
                          <option>STP & WTP Management</option>
                          <option>Other / General Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5 ml-1">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        placeholder="Tell us about your requirements..."
                        rows={5}
                        value={formData.message}
                        onChange={updateField}
                        required
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {status === "error" && (
                      <p className="text-red-500 text-sm">
                        Something went wrong. Please try again or call us directly.
                      </p>
                    )}

                    <Button
                      type="submit"
                      variant="gradient"
                      size="lg"
                      disabled={status === "submitting"}
                      className="w-full sm:w-auto justify-center"
                    >
                      {status === "submitting" ? (
                        <>
                          <span className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>Send Message →</>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <SectionHeading subtitle="Our Office" title="Visit Us" center={false} />

              <GlassCard className="p-6 space-y-5 bg-white border-gray-100" hover={false}>
                <div className="flex items-start gap-3">
                  <FiMapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-navy text-sm">Head Office</h4>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                      4th floor, High Mark Chambers, Khajaguda X road,<br />Cyberabad, Hyderabad – 500008
                    </p>
                  </div>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex items-center gap-3">
                  <FiPhone className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <h4 className="font-semibold text-navy text-sm">Phone</h4>
                    <a href="tel:+919100694137" className="text-gold text-sm mt-1 block hover:underline">
                      +91 9100694137
                    </a>
                  </div>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex items-center gap-3">
                  <FiMail className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <h4 className="font-semibold text-navy text-sm">Email</h4>
                    <a href="mailto:Info@amazepms.com" className="text-gold text-sm mt-1 block hover:underline">
                      Info@amazepms.com
                    </a>
                  </div>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex items-center gap-3">
                  <FiClock className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <h4 className="font-semibold text-navy text-sm">Working Hours</h4>
                    <p className="text-gray-500 text-sm mt-1">Mon – Sat: 9:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </GlassCard>

              {/* Quick actions */}
              <div className="space-y-3">
                <a
                  href="tel:+919100694137"
                  className="flex items-center gap-3 px-5 py-4 rounded-xl bg-navy text-white hover:bg-navy-light transition-all duration-300 group"
                >
                  <FiPhone className="w-5 h-5 text-gold shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-white/50 uppercase tracking-wider">Call us directly</p>
                    <p className="font-semibold group-hover:text-gold transition-colors">+91 9100694137</p>
                  </div>
                  <span className="text-white/30 group-hover:text-gold transition-colors">→</span>
                </a>
                <a
                  href="mailto:Info@amazepms.com"
                  className="flex items-center gap-3 px-5 py-4 rounded-xl border border-gold/30 text-navy hover:bg-gold/5 transition-all duration-300 group"
                >
                  <FiMail className="w-5 h-5 text-gold shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Email us</p>
                    <p className="font-semibold text-sm group-hover:text-gold transition-colors">Info@amazepms.com</p>
                  </div>
                  <span className="text-gray-300 group-hover:text-gold transition-colors">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <MapSection />
    </>
  );
}
