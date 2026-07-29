"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/lib/icons";

export default function CTASection() {
  return (
    <section className="py-28 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 gold-dot-pattern opacity-20" />
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-gold/5 rounded-full blur-3xl"
        />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-3 text-gold text-xs font-bold uppercase tracking-[0.3em] mb-6">
            <span className="h-px w-8 bg-gold/50" />
            Get in Touch
            <span className="h-px w-8 bg-gold/50" />
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 text-balance"
        >
          Ready to work <span className="gradient-text">with us</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/50 text-lg mb-10 max-w-xl mx-auto"
        >
          Experience premium property management with India&apos;s most trusted team.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center gap-6"
        >
          <a
            href="tel:+919100694137"
            className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text hover:opacity-80 transition-opacity tracking-tight"
          >
            +91 9100694137
          </a>
          <div className="flex items-center gap-3 text-white/30 text-xs uppercase tracking-[0.2em]">
            <span className="w-6 h-px bg-white/10" />
            Call us for a free consultation
            <span className="w-6 h-px bg-white/10" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Button variant="gradient" size="lg" href="/contact" rightIcon={<ArrowRightIcon />}>
            Contact Us
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
