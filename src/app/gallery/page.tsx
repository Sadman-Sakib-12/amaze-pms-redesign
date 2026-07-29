"use client";

import { useState } from "react";
import Masonry from "react-masonry-css";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

const images = Array.from({ length: 16 }, (_, i) => ({
  src: `/api/placeholder/400/${300 + (i % 3) * 100}`,
  title: `Gallery Image ${i + 1}`,
  width: 400,
  height: 300 + (i % 3) * 100,
}));

const breakpointColumns = {
  default: 3,
  1024: 2,
  640: 1,
};

export default function GalleryPage() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <>
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Gallery" title="Our Work in Action" light />
        </div>
      </section>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <Masonry breakpointCols={breakpointColumns} className="flex gap-4" columnClassName="">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 10) * 0.05 }}
                className="mb-4"
              >
                <button
                  onClick={() => { setIndex(i); setOpen(true); }}
                  className="block w-full rounded-xl overflow-hidden group cursor-pointer"
                >
                  <div
                    className="bg-gray-200 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-500"
                    style={{ height: img.height, background: `linear-gradient(135deg, #f0f0f0, #e0e0e0)` }}
                  >
                    <span className="text-gray-400 text-sm">{img.title}</span>
                  </div>
                </button>
              </motion.div>
            ))}
          </Masonry>
        </div>
      </AnimatedSection>

      {open && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={images.map((img) => ({ src: img.src }))}
        />
      )}
    </>
  );
}
