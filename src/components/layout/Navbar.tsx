"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Strength", href: "/our-strength" },
  { label: "Our Clients", href: "/our-clients" },
  { label: "Recruitments", href: "/recruitments" },
  { label: "Gallery", href: "/gallery" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-navy/80 backdrop-blur-2xl border-b border-white/5 shadow-2xl shadow-black/10"
            : "bg-gradient-to-b from-black/30 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="relative group">
              <span className="text-2xl font-bold tracking-tight">
                <span className="gradient-text">Amaze</span>
                <span className={`transition-colors duration-300 ${scrolled ? "text-white" : "text-white/90"}`}>PMS</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm text-white/70 hover:text-gold transition-colors duration-300 rounded-lg hover:bg-white/5 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-4 right-4 h-px bg-gold/0 group-hover:bg-gold/60 transition-all duration-300 scale-x-0 group-hover:scale-x-100" />
                </Link>
              ))}
              <Link
                href="/contact"
                className="ml-3 px-5 py-2 rounded-full bg-gradient-to-r from-gold to-gold-light text-navy text-sm font-semibold hover:shadow-lg hover:shadow-gold/25 transition-all duration-300"
              >
                Get a Quote
              </Link>
            </div>

            <button onClick={() => setIsOpen(true)} className="lg:hidden flex flex-col gap-1.5 p-2 text-white group" aria-label="Open menu">
              <span className="block w-6 h-0.5 bg-gold rounded-full transition-all group-hover:w-8" />
              <span className="block w-6 h-0.5 bg-gold rounded-full" />
              <span className="block w-6 h-0.5 bg-gold rounded-full transition-all group-hover:w-8" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 250 }}
              className="fixed top-0 right-0 bottom-0 w-80 z-50 bg-navy/95 backdrop-blur-2xl border-l border-white/10 p-8"
            >
              <div className="flex justify-between items-center mb-10">
                <span className="text-lg font-bold gradient-text">Menu</span>
                <button onClick={() => setIsOpen(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all" aria-label="Close menu">
                  ✕
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3.5 text-white/70 hover:text-gold hover:bg-white/5 rounded-xl transition-all duration-200 text-sm font-medium"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-3.5 rounded-full bg-gradient-to-r from-gold to-gold-light text-navy text-center text-sm font-semibold hover:shadow-lg hover:shadow-gold/25 transition-all"
                >
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
