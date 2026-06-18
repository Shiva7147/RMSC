"use client";

import { motion } from "framer-motion";
import { ArrowRight, Trophy, Users, Star, Clock, MapPin, Calendar, CheckCircle2, Shield, Ticket, Send } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { MOCK_FEATURED_SCREENING, MOCK_ANNOUNCEMENTS } from "@/lib/mockData";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      
      {/* 1. Cinematic Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/hero.png" 
            alt="Real Madrid Mumbai - Bernabeu meets Mumbai" 
            fill 
            className="object-cover object-center"
            priority 
          />
          {/* Dark Navy/Black Gradient Overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 border border-white/20 rounded-full bg-black/60 backdrop-blur-md"
          >
            <CheckCircle2 size={14} className="text-[#00529F]" />
            <span className="text-white font-bold text-xs uppercase tracking-widest">Official Real Madrid Supporters Club</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-4 drop-shadow-2xl"
          >
            Casa Blanca in the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-white animate-pulse-slow">
              City of Dreams
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-2 font-medium"
          >
            Welcome to the theater of dreams. From the iconic Santiago Bernabéu to Bombay nights, we bring the ultimate matchday experience to the city.
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-sm md:text-base text-[#00529F] max-w-3xl mx-auto mb-10 font-bold uppercase tracking-widest"
          >
            Proud to be one of the biggest supporters clubs in India.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#membership" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-black rounded-full transition-transform hover:scale-105 hover:bg-gray-200 uppercase tracking-wider text-sm flex items-center justify-center gap-2">
              Join La Familia <ArrowRight size={18} />
            </a>
            <a href="#screenings" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-all uppercase tracking-wider text-sm">
              View Screenings
            </a>
          </motion.div>
        </div>
      </section>

      {/* Animated Chant Line */}
      <div className="w-full bg-[#00529F] py-3 overflow-hidden whitespace-nowrap flex items-center border-y border-white/10">
        <motion.div 
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-8 items-center text-white font-black uppercase tracking-widest text-sm"
        >
          {Array(10).fill("Hala Madrid y Nada Más • Official Supporters Club • ").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>

      {/* 2. About the Club */}
      <section id="about" className="py-24 bg-white text-black">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <span className="text-[#00529F] font-bold tracking-widest uppercase text-sm mb-2 block">Nuestra Historia</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6">About The Club</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Real Madrid Mumbai is more than just a fan group—it is the official heartbeat of Madridistas in India's City of Dreams. Founded with a singular passion for the famous white jersey, we exist to recreate the Santiago Bernabéu atmosphere right here in Bombay.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                From organizing massive 500+ capacity screenings for El Clásico and Champions League nights to hosting local turf football sessions and community charity drives, we live and breathe the values of Real Madrid: fighting until the end and striving for greatness.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-3xl font-black text-[#00529F] mb-1">10.9K+</h3>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Madridistas</p>
                </div>
                <div>
                  <h3 className="text-3xl font-black text-black mb-1">50+</h3>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Venues</p>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 relative">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <Image src="/images/gallery_5.png" alt="Real Madrid Mumbai Community" fill className="object-cover" />
                <div className="absolute inset-0 bg-black/10" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-[#00529F] text-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
                <Shield size={32} className="mb-4" />
                <h4 className="font-black uppercase tracking-wider text-xl mb-2">Hasta El Final</h4>
                <p className="text-sm opacity-90">We support the badge through every victory and every defeat. That is the Madridista way.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Match Screening (Noche de Partido) */}
      <section id="screenings" className="py-24 relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-[url('/images/crowd.png')] bg-cover bg-center opacity-[0.02] pointer-events-none" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
            
            {/* Poster / Details */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-white text-black text-xs font-black uppercase tracking-wider rounded-full">Noche de Partido</span>
                <span className="px-3 py-1 bg-white/10 text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00529F] animate-pulse" /> Next Match
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4 leading-none">
                {MOCK_FEATURED_SCREENING.matchTitle}
              </h2>
              <p className="text-[#00529F] font-bold text-lg mb-6 uppercase tracking-wider">
                {MOCK_FEATURED_SCREENING.competition}
              </p>
              
              <div className="space-y-4 mb-8 glass-card p-6 rounded-2xl border border-white/5 bg-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">{MOCK_FEATURED_SCREENING.date}</p>
                    <p className="text-sm text-gray-400">Kickoff: {MOCK_FEATURED_SCREENING.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-[#00529F]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">{MOCK_FEATURED_SCREENING.venueName}</p>
                    <p className="text-sm text-gray-400">{MOCK_FEATURED_SCREENING.address}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={MOCK_FEATURED_SCREENING.rsvpUrl} className="px-8 py-4 bg-[#00529F] text-white font-black rounded-xl hover:bg-blue-600 transition-all uppercase tracking-wider w-full sm:w-auto text-center">
                  Reserve Spot
                </a>
                <Link href="/screenings" className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-all uppercase tracking-wider w-full sm:w-auto text-center">
                  All Screenings
                </Link>
              </div>
            </motion.div>

            {/* Visual / Countdown */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <Image src="/images/crowd.png" alt="Matchday Crowd" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                {/* Floating Countdown */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="glass-card-dark p-6 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl">
                    <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Kickoff In</p>
                    <div className="flex justify-between items-center text-center text-white">
                      <div className="flex-1"><span className="block text-3xl font-black">04</span><span className="text-[10px] text-gray-500 uppercase">Days</span></div>
                      <div className="text-2xl font-black text-[#00529F] pb-4">:</div>
                      <div className="flex-1"><span className="block text-3xl font-black">12</span><span className="text-[10px] text-gray-500 uppercase">Hours</span></div>
                      <div className="text-2xl font-black text-[#00529F] pb-4">:</div>
                      <div className="flex-1"><span className="block text-3xl font-black">45</span><span className="text-[10px] text-gray-500 uppercase">Mins</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. Momentos (Gallery Preview) */}
      <section id="gallery" className="py-24 relative bg-black border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 text-center md:text-left gap-6">
            <div>
              <span className="text-[#00529F] font-bold tracking-widest uppercase text-sm mb-2 block">Galería</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Matchday Magic</h2>
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-wider text-sm hover:text-[#00529F] transition-colors border border-white/20 px-6 py-3 rounded-full">
              View Full Gallery <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-square rounded-2xl overflow-hidden group"
              >
                <Image src={`/images/gallery_${i}.png`} alt={`Gallery image ${i}`} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Image src="/images/logo.png" alt="RMM" width={40} height={40} className="opacity-50" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Anuncios (Latest Updates) */}
      <section id="updates" className="py-24 bg-black border-t border-white/10 text-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="text-center mb-16">
            <span className="text-[#00529F] font-bold tracking-widest uppercase text-sm mb-2 block">Anuncios</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Latest Updates</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Stay up to date with the official Real Madrid Mumbai Supporters Club.</p>
          </div>

          <div className="space-y-6">
            {MOCK_ANNOUNCEMENTS.map((announcement) => (
              <motion.div 
                key={announcement.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-black border border-white/20 p-4 md:p-6 rounded-3xl flex flex-col md:flex-row gap-6 hover:border-[#00529F] transition-colors overflow-hidden group"
              >
                {/* Announcement Image */}
                {announcement.imageUrl && (
                  <div className="relative w-full md:w-64 h-48 md:h-auto rounded-2xl overflow-hidden shrink-0">
                    <Image 
                      src={announcement.imageUrl} 
                      alt={announcement.title} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                
                <div className="flex flex-col justify-center py-2">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full">{announcement.category}</span>
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">{announcement.date}</span>
                  </div>
                  <h3 className="text-2xl font-black mb-3">{announcement.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">{announcement.content}</p>
                  
                  {announcement.linkUrl && (
                    <div className="mt-auto">
                      <Link href={announcement.linkUrl} className="inline-flex items-center gap-2 text-[#00529F] font-bold text-sm uppercase tracking-wider hover:text-blue-400 transition-colors">
                        {announcement.linkLabel || "Read More"} <ArrowRight size={16} />
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact Form */}
      <section id="contact" className="py-24 bg-white text-black border-t border-black/10">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-[#00529F] font-bold tracking-widest uppercase text-sm mb-2 block">Contacto</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">Get In Touch</h2>
            <p className="text-gray-600">Have questions about memberships or upcoming screenings? Reach out to us.</p>
          </div>

          <form className="bg-gray-50 border border-gray-200 p-8 md:p-10 rounded-3xl max-w-2xl mx-auto space-y-6 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Your Name</label>
                <input type="text" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-black focus:outline-none focus:border-[#00529F] transition-colors" placeholder="Madridista" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                <input type="email" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-black focus:outline-none focus:border-[#00529F] transition-colors" placeholder="hala@madrid.com" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Message</label>
              <textarea rows={4} className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-black focus:outline-none focus:border-[#00529F] transition-colors resize-none" placeholder="How can we help?"></textarea>
            </div>
            <button type="button" className="w-full py-4 bg-black text-white font-black uppercase tracking-wider rounded-xl hover:bg-gray-800 transition-colors flex justify-center items-center gap-2">
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>
      </section>

      {/* 7. Membership Details */}
      <section id="membership" className="py-24 bg-black border-y border-white/10 text-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-[#00529F] font-bold tracking-widest uppercase text-sm mb-2 block">La Familia Blanca</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">Join The Club</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Unlock exclusive perks, priority screening access, and members-only merch by becoming an official part of Real Madrid Mumbai.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl hover:border-[#00529F] transition-colors">
              <Ticket className="text-[#00529F] mb-6" size={32} />
              <h3 className="text-xl font-bold uppercase tracking-wider mb-3">Priority RSVPs</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Get first access to all El Clásico and UCL screening registrations before they open to the public.</p>
            </div>
            <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl hover:border-[#00529F] transition-colors shadow-[0_0_30px_rgba(0,82,159,0.1)] relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-[#00529F] text-white text-[10px] font-black uppercase tracking-widest rounded-full">Most Popular</div>
              <Shield className="text-white mb-6" size={32} />
              <h3 className="text-xl font-bold uppercase tracking-wider mb-3">Exclusive Merch</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">Members-only access to official Real Madrid Mumbai scarves, tees, and matchday gear.</p>
              <Link href="/members" className="block w-full py-3 bg-white text-black text-center font-bold uppercase tracking-wider rounded-xl hover:bg-gray-200 transition-colors">
                Apply Now
              </Link>
            </div>
            <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl hover:border-[#00529F] transition-colors">
              <Star className="text-[#00529F] mb-6" size={32} />
              <h3 className="text-xl font-bold uppercase tracking-wider mb-3">Discounted Entry</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Special cover charges and F&B deals at our partnered sports bars during screenings.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
