"use client";

import { motion } from "framer-motion";
import { Flag, Shirt, Mic2, Beer } from "lucide-react";
import Image from "next/image";

export default function GameDaysPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      
      {/* Hero Section */}
      <section className="relative py-24 mb-16 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[url('/images/crowd.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[#0B132B]/80 backdrop-blur-sm" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block px-4 py-1 border border-[#FDB913]/30 rounded-full bg-black/40 backdrop-blur-md"
          >
            <span className="text-[#FDB913] font-bold text-xs uppercase tracking-widest">La Casa</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-6"
          >
            Noche de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FDB913] to-white">Partido</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Every screening feels like a little Bernabéu. The chants, the tension, the celebrations — experience Real Madrid the way it was meant to be experienced.
          </motion.p>
        </div>
      </section>

      {/* Rules of La Casa */}
      <section className="container mx-auto px-4 lg:px-8 mb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">The Madridista Way</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">When you enter a Real Madrid Mumbai screening, you are part of La Familia. Bring the energy, respect the badge.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <Shirt className="text-[#FDB913] mb-6" size={32} />
            <h3 className="text-xl font-bold uppercase tracking-wider mb-3">Wear White</h3>
            <p className="text-gray-400">Our venues turn into a sea of white on matchdays. Wear your favorite Real Madrid kit. Other club jerseys are strictly prohibited.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <Mic2 className="text-[#00529F] mb-6" size={32} />
            <h3 className="text-xl font-bold uppercase tracking-wider mb-3">Sing Loud</h3>
            <p className="text-gray-400">From 'Hala Madrid y Nada Más' to 'Cómo No Te Voy a Querer'. We sing for the badge until the final whistle. Hasta el Final.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <Flag className="text-[#FDB913] mb-6" size={32} />
            <h3 className="text-xl font-bold uppercase tracking-wider mb-3">Bring the Passion</h3>
            <p className="text-gray-400">Flags, scarves, and tifos are welcome. Stand up, cheer, and be part of the 12th man. We live and breathe every minute.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <Beer className="text-[#00529F] mb-6" size={32} />
            <h3 className="text-xl font-bold uppercase tracking-wider mb-3">Respect the Venue</h3>
            <p className="text-gray-400">We partner with premium sports bars across Mumbai. Celebrate hard, but treat the staff and the venue with ultimate respect.</p>
          </motion.div>
        </div>
      </section>

      {/* Cinematic Image Break */}
      <section className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10"
        >
          <Image src="/images/gallery_1.png" alt="Matchday celebrations" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/80 to-transparent flex items-end p-8 md:p-12">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white drop-shadow-lg">
              "The city is Mumbai.<br/>The soul is Madrid."
            </h2>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
