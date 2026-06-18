"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mocking Firebase Submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message sent successfully! We will get back to you soon.");
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0B132B] pt-12 pb-24">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black uppercase text-white tracking-tight mb-4"
          >
            Get In <span className="text-[#FDB913]">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Have a question about screenings, memberships, or collaborations? Drop us a message.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Contact Information</h3>
              <ul className="space-y-6 text-gray-300">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00529F]/20 flex items-center justify-center shrink-0">
                    <MapPin className="text-[#FDB913]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Location</h4>
                    <p className="text-sm leading-relaxed">Based in Mumbai, Maharashtra.<br/>Screenings are held at various premium venues.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#00529F]/20 flex items-center justify-center shrink-0">
                    <Mail className="text-[#FDB913]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Email Address</h4>
                    <p className="text-sm">contact@realmadridmumbai.com</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Social Media</h3>
              <p className="text-sm text-gray-400 mb-6">Follow us for the latest updates on match screenings and community events.</p>
              <div className="flex items-center gap-4">
                <a href="https://instagram.com/rm_mumbai" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-3 bg-[#0B132B] border border-white/10 rounded-xl hover:bg-[#FDB913] hover:text-[#0B132B] hover:border-[#FDB913] transition-all font-bold text-sm text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> Instagram
                </a>
                <a href="#" className="flex items-center gap-3 px-6 py-3 bg-[#0B132B] border border-white/10 rounded-xl hover:bg-[#FDB913] hover:text-[#0B132B] hover:border-[#FDB913] transition-all font-bold text-sm text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg> Twitter / X
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300 uppercase tracking-wider">Full Name</label>
                  <input required type="text" className="w-full px-4 py-3 bg-[#0B132B] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FDB913] transition-colors" placeholder="Cristiano Ronaldo" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300 uppercase tracking-wider">Email Address</label>
                  <input required type="email" className="w-full px-4 py-3 bg-[#0B132B] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FDB913] transition-colors" placeholder="cr7@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300 uppercase tracking-wider">Phone Number</label>
                  <input required type="tel" className="w-full px-4 py-3 bg-[#0B132B] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FDB913] transition-colors" placeholder="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-300 uppercase tracking-wider">Inquiry Type</label>
                  <select className="w-full px-4 py-3 bg-[#0B132B] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FDB913] transition-colors appearance-none">
                    <option value="Join">Join the Club</option>
                    <option value="Screening">Match Screening</option>
                    <option value="Collaboration">Collaboration</option>
                    <option value="General">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-300 uppercase tracking-wider">Message</label>
                <textarea required rows={5} className="w-full px-4 py-3 bg-[#0B132B] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FDB913] transition-colors resize-none" placeholder="Tell us what you need..."></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-white text-[#0B132B] font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : (
                  <>Send Message <Send size={20} /></>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
