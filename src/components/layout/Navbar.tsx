"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import Image from "next/image";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-[#0B132B]/90 backdrop-blur-lg border-b border-white/10 py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 group-hover:scale-110 transition-transform duration-300">
            <Image src="/images/logo.png" alt="RMM Logo" fill className="object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg leading-none tracking-wider">REAL MADRID</span>
            <span className="font-bold text-xs text-[#FDB913] tracking-[0.2em]">MUMBAI</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link key={link.name} href={link.href} className="text-sm font-bold hover:text-[#FDB913] transition-colors uppercase tracking-wider">
              {link.name}
            </Link>
          ))}
          <Link href="/members" className="px-5 py-2.5 bg-white text-[#0B132B] font-black rounded-full hover:bg-[#FDB913] hover:scale-105 transition-all text-sm uppercase tracking-wider">
            Join La Familia
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[72px] left-0 w-full bg-[#0B132B]/95 backdrop-blur-xl border-t border-white/10 flex flex-col items-center justify-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-black hover:text-[#FDB913] transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/members" 
              onClick={() => setIsOpen(false)}
              className="mt-4 px-8 py-4 bg-white text-[#0B132B] font-black rounded-full hover:bg-[#FDB913] transition-all text-lg uppercase tracking-wider"
            >
              Join La Familia
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
