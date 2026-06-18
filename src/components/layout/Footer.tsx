import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[#0B132B] border-t border-white/10 pt-20 pb-10 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-5 pointer-events-none" />
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative w-12 h-12 group-hover:scale-110 transition-transform duration-300">
                <Image src="/images/logo.png" alt="RMM Logo" fill className="object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl leading-none tracking-wider">REAL MADRID</span>
                <span className="font-bold text-xs text-[#FDB913] tracking-[0.2em]">MUMBAI</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm max-w-sm mb-6 leading-relaxed">
              Casa Blanca in the City of Dreams. From Bernabéu nights to Bombay lights, we bring Madridistas together for screenings, chants, and unforgettable football moments.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://instagram.com/rm_mumbai" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FDB913] hover:text-[#0B132B] transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FDB913] hover:text-[#0B132B] transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="mailto:contact@realmadridmumbai.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FDB913] hover:text-[#0B132B] transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold mb-6 text-[#FDB913] uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-[#FDB913] uppercase tracking-wider text-sm">La Familia</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#00529F] shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Screenings across Mumbai. See schedule for specific venues.</span>
              </li>
              <li>
                <Link href="/members" className="inline-block px-6 py-2 bg-white/10 hover:bg-white text-white hover:text-[#0B132B] rounded-lg transition-colors text-sm font-bold mt-2">
                  Join The Club
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Real Madrid Mumbai. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs text-center md:text-right max-w-xl">
            This is an independent supporters club community website. Official Real Madrid membership and club information should be verified through Real Madrid's official channels.
          </p>
        </div>
      </div>
    </footer>
  );
}
