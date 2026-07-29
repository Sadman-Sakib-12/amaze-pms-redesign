"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!localStorage.getItem("cookie-consent"));
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "true");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-xl border-t border-white/10 p-4"
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/70 text-sm">We use cookies to improve your experience. By using our site, you consent to cookies.</p>
            <button onClick={accept} className="px-6 py-2 rounded-full bg-gold text-navy text-sm font-medium hover:bg-gold-light transition-colors whitespace-nowrap">Accept</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
