"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import Image from "next/image";

// Using the 8 generated images
const MOCK_GALLERY = [
  { id: "1", title: "Celebrations", category: "UCL Nights", eventName: "UCL Semi-Final", imageUrl: "/images/gallery_1.png" },
  { id: "2", title: "Tifo Display", category: "Tifos", eventName: "El Clásico", imageUrl: "/images/gallery_2.png" },
  { id: "3", title: "Scarves Up", category: "UCL Nights", eventName: "UCL Final", imageUrl: "/images/gallery_3.png" },
  { id: "4", title: "Pure Passion", category: "Screenings", eventName: "La Liga Decider", imageUrl: "/images/gallery_4.png" },
  { id: "5", title: "The Family", category: "Screenings", eventName: "UCL Quarter-Final", imageUrl: "/images/gallery_5.png" },
  { id: "6", title: "RMM Scarf", category: "Community", eventName: "Derby", imageUrl: "/images/gallery_6.png" },
  { id: "7", title: "City of Dreams", category: "Community", eventName: "Mumbai Skyline", imageUrl: "/images/gallery_7.png" },
  { id: "8", title: "Turf Night", category: "Football Sessions", eventName: "RMM Cup", imageUrl: "/images/gallery_8.png" },
];

const CATEGORIES = ["All", "Screenings", "UCL Nights", "El Clásico", "Tifos", "Community", "Football Sessions"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredGallery = filter === "All" 
    ? MOCK_GALLERY 
    : MOCK_GALLERY.filter(item => item.category === filter);

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 mt-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block px-4 py-1 border border-[#FDB913]/30 rounded-full bg-black/40"
          >
            <span className="text-[#FDB913] font-bold text-xs uppercase tracking-widest">Galería</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6"
          >
            Matchday <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">Memories</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400"
          >
            Relive the passion, the celebrations, and the heartbreaks. We are one family.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all border ${
                filter === cat 
                  ? "bg-[#FDB913] text-[#0B132B] border-[#FDB913]" 
                  : "bg-transparent text-gray-400 border-gray-600 hover:border-white hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredGallery.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer bg-[#050a15] border border-white/5"
                onClick={() => setSelectedImage(item.imageUrl)}
              >
                <Image 
                  src={item.imageUrl} 
                  alt={item.title} 
                  width={500} 
                  height={500} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="text-[#FDB913] text-xs font-bold uppercase tracking-widest mb-1">{item.category}</div>
                  <h3 className="text-white font-bold text-lg leading-tight mb-1">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.eventName}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredGallery.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg">No images found for this category.</p>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 p-3 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative w-full max-w-5xl aspect-video md:aspect-auto h-[50vh] md:h-[80vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={selectedImage} alt="Gallery Enlarge" fill className="object-contain" />
              <div className="absolute bottom-6 right-6">
                <a href="https://instagram.com/rm_mumbai" target="_blank" className="flex items-center gap-2 px-4 py-2 bg-white text-black font-bold text-sm uppercase tracking-wider rounded-lg shadow-lg hover:bg-[#FDB913] transition-colors">
                  <ExternalLink size={16} /> View on IG
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
