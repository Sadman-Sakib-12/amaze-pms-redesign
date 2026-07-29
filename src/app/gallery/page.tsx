"use client";

import { useState } from "react";
import Masonry from "react-masonry-css";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

// Gallery categories and items using Unsplash images for property management visuals
const categories = ["All", "Security", "Housekeeping", "Landscaping", "Technical", "Facilities"];

const galleryItems = [
  { src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80", thumb: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=70", title: "Premium Office Complex", category: "Facilities", height: 400 },
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", thumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70", title: "Professional Security Team", category: "Security", height: 500 },
  { src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80", thumb: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&q=70", title: "Corporate Housekeeping", category: "Housekeeping", height: 350 },
  { src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80", thumb: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=70", title: "Landscaping & Garden", category: "Landscaping", height: 450 },
  { src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80", thumb: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=70", title: "Technical MEP Services", category: "Technical", height: 380 },
  { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", thumb: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=70", title: "Modern Office Facilities", category: "Facilities", height: 420 },
  { src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80", thumb: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=70", title: "CCTV Surveillance", category: "Security", height: 360 },
  { src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80", thumb: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=70", title: "Floor Cleaning Operations", category: "Housekeeping", height: 480 },
  { src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80", thumb: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=70", title: "Tropical Landscaping", category: "Landscaping", height: 400 },
  { src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80", thumb: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&q=70", title: "Electrical Maintenance", category: "Technical", height: 350 },
  { src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80", thumb: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=70", title: "Building Infrastructure", category: "Facilities", height: 440 },
  { src: "https://images.unsplash.com/photo-1579547945413-497e1b99dac0?w=800&q=80", thumb: "https://images.unsplash.com/photo-1579547945413-497e1b99dac0?w=400&q=70", title: "Swimming Pool Care", category: "Facilities", height: 380 },
  { src: "https://images.unsplash.com/photo-1565843708714-52ecf69ab81f?w=800&q=80", thumb: "https://images.unsplash.com/photo-1565843708714-52ecf69ab81f?w=400&q=70", title: "Security Personnel", category: "Security", height: 460 },
  { src: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&q=80", thumb: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&q=70", title: "Office Deep Cleaning", category: "Housekeeping", height: 400 },
  { src: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&q=80", thumb: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=400&q=70", title: "Garden Maintenance", category: "Landscaping", height: 360 },
  { src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", thumb: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=70", title: "Premium Residential", category: "Facilities", height: 420 },
];

const breakpointColumns = {
  default: 3,
  1024: 2,
  640: 1,
};

export default function GalleryPage() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? galleryItems : galleryItems.filter((g) => g.category === activeCategory);

  return (
    <>
      <section className="pt-32 pb-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-140 h-140 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-100 h-100 bg-gold/3 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <SectionHeading subtitle="Gallery" title="Our Work in Action" light />
          <p className="text-white/50 max-w-2xl mx-auto">
            A glimpse into our operations across properties throughout India.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gold text-navy shadow-lg shadow-gold/25"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4">
          <Masonry
            breakpointCols={breakpointColumns}
            className="flex gap-4"
            columnClassName="flex flex-col gap-4"
          >
            {filtered.map((img, i) => (
              <motion.div
                key={`${img.title}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (i % 9) * 0.06, duration: 0.5 }}
                layout
              >
                <button
                  onClick={() => {
                    setIndex(galleryItems.findIndex((g) => g.src === img.src));
                    setOpen(true);
                  }}
                  className="block w-full rounded-2xl overflow-hidden group relative shadow-md hover:shadow-2xl hover:shadow-black/20 transition-all duration-500"
                  aria-label={img.title}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.thumb}
                    alt={img.title}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                    style={{ height: img.height }}
                    loading="lazy"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                    <div>
                      <p className="text-white font-semibold text-sm">{img.title}</p>
                      <span className="text-gold text-xs">{img.category}</span>
                    </div>
                    <div className="ml-auto w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                      <span className="text-white text-xs">⤡</span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </Masonry>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400">No images in this category.</div>
          )}
        </div>
      </AnimatedSection>

      {open && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={galleryItems.map((img) => ({ src: img.src, alt: img.title }))}
        />
      )}
    </>
  );
}
