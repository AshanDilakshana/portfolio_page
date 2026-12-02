// src/components/Gallery.jsx
import React from "react";
import { motion } from "framer-motion";

export default function Gallery() {
  const IMAGES = ["/a1.png", "/a2.png", "/a3.png"];

  return (
    <section id="gallery" className="py-16">
      <h2 className="section-title">Gallery</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {IMAGES.map((src, i) => (
          <motion.div
            key={src}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-panel group cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
            <img
              src={src}
              alt={`Gallery ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 pointer-events-none"
            />
            {/* Inner Ring */}
            <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10 rounded-3xl z-20 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
