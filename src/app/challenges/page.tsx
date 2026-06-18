"use client";

import { motion } from "framer-motion";
import { Trophy, HelpCircle, Camera, Shirt, Clock, Star } from "lucide-react";
import Image from "next/image";

export default function ChallengesPage() {
  return (
    <div className="min-h-screen bg-[#0B132B] pt-24 pb-24 text-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        
        <div className="text-center mb-16 mt-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block px-4 py-1 border border-[#FDB913]/30 rounded-full bg-black/40 backdrop-blur-md"
          >
            <span className="text-[#FDB913] font-bold text-xs uppercase tracking-widest">Participa</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6"
          >
            Community <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">Challenges</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Predict scores, vote for the Man of the Match, and prove your Madridismo.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Challenge: Score Predictor */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 glass-card-dark p-8 md:p-10 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('/images/crowd.png')] bg-cover bg-center opacity-[0.03] pointer-events-none" />
            
            <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded-full uppercase tracking-wider border border-red-500/30">
              <Clock size={14} /> Ends in 24h
            </div>
            
            <div className="flex items-center gap-4 mb-8">
              <Trophy size={32} className="text-[#FDB913]" />
              <h2 className="text-2xl font-black uppercase tracking-wider">Predicción</h2>
            </div>
            
            <div className="bg-[#0B132B]/80 rounded-2xl p-6 md:p-8 mb-8 border border-white/10 relative overflow-hidden">
              <div className="text-center mb-6 text-sm text-[#00529F] font-bold uppercase tracking-widest">
                UEFA Champions League
              </div>
              <div className="flex items-center justify-between max-w-md mx-auto">
                <div className="text-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                    <Image src="/images/logo.png" alt="RM" width={50} height={50} className="object-contain" />
                  </div>
                  <div className="font-bold text-lg">Real Madrid</div>
                </div>
                <div className="text-3xl font-black text-[#FDB913]">VS</div>
                <div className="text-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                    <span className="text-white font-bold text-xl">FCB</span>
                  </div>
                  <div className="font-bold text-lg">Bayern</div>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-6 mt-10">
                <input type="number" min="0" max="15" className="w-20 h-20 bg-white/5 border border-white/20 rounded-xl text-center text-4xl font-black text-white focus:border-[#FDB913] focus:outline-none transition-colors focus:bg-white/10" placeholder="0" />
                <span className="text-2xl text-gray-500">-</span>
                <input type="number" min="0" max="15" className="w-20 h-20 bg-white/5 border border-white/20 rounded-xl text-center text-4xl font-black text-white focus:border-[#FDB913] focus:outline-none transition-colors focus:bg-white/10" placeholder="0" />
              </div>
            </div>
            
            <button className="w-full py-4 shimmer-button rounded-xl uppercase tracking-wider transition-transform hover:scale-[1.02]">
              Submit Prediction
            </button>
          </motion.div>

          {/* Sidebar Challenges */}
          <div className="space-y-6">
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6 rounded-3xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <Star className="text-[#00529F]" size={24} />
                <h3 className="font-bold uppercase tracking-wider">Jugador del Partido</h3>
              </div>
              <p className="text-sm text-gray-400 mb-6">Vote for the MOTM against Athletic Club.</p>
              
              <div className="space-y-3">
                {["Jude Bellingham", "Vinícius Jr", "Brahim Díaz", "Fede Valverde"].map((player) => (
                  <button key={player} className="w-full p-4 bg-[#0B132B] border border-white/10 rounded-xl text-left text-sm font-bold hover:border-[#FDB913] hover:text-[#FDB913] transition-colors flex justify-between items-center group">
                    {player}
                    <div className="w-4 h-4 rounded-full border border-gray-500 group-hover:border-[#FDB913]" />
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6 rounded-3xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <HelpCircle className="text-[#FDB913]" size={24} />
                <h3 className="font-bold uppercase tracking-wider">Quiz Madridista</h3>
              </div>
              <p className="text-sm text-gray-400 mb-6">Test your El Clásico history knowledge.</p>
              <button className="w-full py-3 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-colors text-sm uppercase tracking-wider">
                Start Quiz
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-6 rounded-3xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <Camera className="text-white" size={24} />
                <h3 className="font-bold uppercase tracking-wider">Foto de la Semana</h3>
              </div>
              <p className="text-sm text-gray-400 mb-6">Upload your best matchday photo on Instagram and tag us.</p>
              <a href="https://instagram.com/rm_mumbai" target="_blank" className="w-full py-3 bg-transparent border border-white/20 text-white text-center font-bold rounded-xl hover:border-white transition-colors text-sm uppercase tracking-wider block">
                Tag @rm_mumbai
              </a>
            </motion.div>

          </div>
        </div>

      </div>
    </div>
  );
}
