"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Search } from "lucide-react";
import Link from "next/link";
import { MOCK_SCREENINGS } from "@/lib/mockData";

export default function ScreeningsPage() {
  const [filter, setFilter] = useState("All");

  const filteredScreenings = MOCK_SCREENINGS.filter(s => {
    if (filter === "All") return true;
    if (filter === "Upcoming") return s.status === "Upcoming";
    if (filter === "Completed") return s.status === "Completed";
    if (filter === "UCL") return s.competition.includes("Champions League");
    if (filter === "La Liga") return s.competition.includes("La Liga");
    return true;
  });

  return (
    <div className="min-h-screen bg-[#0B132B] pt-12 pb-24">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase text-white tracking-tight mb-4"
          >
            Match <span className="text-[#FDB913]">Screenings</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Join the Madridista family in Mumbai for the biggest games of the season. 
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-12"
        >
          {["All", "Upcoming", "Completed", "UCL", "La Liga"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
                filter === f 
                ? "bg-[#FDB913] text-[#0B132B]" 
                : "bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Screenings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredScreenings.map((screening, i) => (
            <motion.div
              key={screening.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-white/20 transition-colors"
            >
              <div className="relative aspect-[16/9] w-full">
                <img src={screening.posterUrl} alt={screening.matchTitle} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${
                    screening.status === "Upcoming" ? "bg-[#00529F] text-white" : "bg-gray-800 text-gray-300"
                  }`}>
                    {screening.status}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-[#FDB913] text-sm font-bold uppercase tracking-wider mb-2">
                  {screening.competition}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 line-clamp-2">
                  {screening.matchTitle}
                </h3>
                
                <div className="space-y-3 mb-6 flex-1">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Calendar size={18} className="text-gray-500 shrink-0" />
                    <span className="text-sm font-medium">{screening.date} · {screening.time}</span>
                  </div>
                  <div className="flex items-start gap-3 text-gray-300">
                    <MapPin size={18} className="text-gray-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{screening.venueName}, {screening.address}</span>
                  </div>
                </div>

                {screening.status === "Upcoming" ? (
                  <Link href={screening.rsvpUrl} className="w-full py-3 bg-white text-[#0B132B] font-bold text-center rounded-xl hover:bg-gray-200 transition-colors">
                    RSVP Now
                  </Link>
                ) : (
                  <div className="w-full py-3 bg-white/10 text-gray-400 font-bold text-center rounded-xl cursor-not-allowed">
                    Event Completed
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredScreenings.length === 0 && (
          <div className="text-center py-24 text-gray-400">
            <Search className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p className="text-lg">No screenings found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
