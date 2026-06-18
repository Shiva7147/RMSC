"use client";

import { motion } from "framer-motion";
import { Star, Shield, Ticket, Users, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function MembersPage() {
  const benefits = [
    { title: "Priority RSVPs", desc: "Get first access to all El Clásico and UCL screening registrations before they open to the public.", icon: <Ticket /> },
    { title: "Exclusive Merch", desc: "Members-only access to official Real Madrid Mumbai scarves, tees, and matchday gear.", icon: <Shield /> },
    { title: "Discounted Entry", desc: "Special cover charges and F&B deals at our partnered sports bars during screenings.", icon: <Star /> },
    { title: "Private Events", desc: "Invites to members-only turf football sessions, quizzes, and end-of-season parties.", icon: <Users /> }
  ];

  return (
    <div className="min-h-screen pt-24 pb-24">
      
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 mt-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block px-4 py-1 border border-[#FDB913]/30 rounded-full bg-black/40"
          >
            <span className="text-[#FDB913] font-bold text-xs uppercase tracking-widest">La Familia Blanca</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6"
          >
            Become an <span className="text-[#00529F]">Official</span> Member
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400"
          >
            Where Madridistas in Mumbai become family. Join the most passionate supporters club in the city and unlock exclusive matchday perks.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto mb-24">
          
          {/* Card Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative stadium-glow"
          >
            <div className="relative aspect-[1.6/1] w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <Image src="/images/membership.png" alt="RMM Membership Card" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#FDB913]/20 rounded-full blur-3xl animate-pulse" />
          </motion.div>

          {/* Benefits */}
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tight mb-8">Membership Perks</h2>
            <div className="space-y-6">
              {benefits.map((benefit, i) => (
                <motion.div 
                  key={benefit.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/10"
                >
                  <div className="w-12 h-12 rounded-full bg-[#0B132B] border border-white/10 flex items-center justify-center shrink-0 text-[#FDB913]">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1 uppercase tracking-wider">{benefit.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10"
            >
              <button className="px-8 py-4 shimmer-button rounded-xl uppercase tracking-wider font-black w-full flex justify-center items-center gap-2 hover:scale-[1.02] transition-transform">
                Apply for Membership <ArrowRight size={20} />
              </button>
              <p className="text-center text-xs text-gray-500 mt-4">
                Note: This is a local supporters club membership. To become an official International Madridista, please visit the official Real Madrid website.
              </p>
            </motion.div>
          </div>

        </div>

      </div>
    </div>
  );
}
