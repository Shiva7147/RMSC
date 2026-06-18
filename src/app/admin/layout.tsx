"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Megaphone, Calendar, ImageIcon, LogOut, Settings } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";
import { toast } from "sonner";
import Image from "next/image";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user && pathname !== "/admin/login") {
      router.replace("/admin/login");
    }
  }, [user, loading, pathname, router]);

  // If on login page, don't show the dashboard sidebar layout
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  // If loading or no user, show empty/loader state
  if (loading || !user) {
    return <div className="min-h-screen bg-[#0B132B]" />;
  }

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully.");
    router.push("/admin/login");
  };

  const nav = [
    { name: "Overview", href: "/admin", icon: <LayoutDashboard size={20} /> },
    { name: "Announcements", href: "/admin/announcements", icon: <Megaphone size={20} /> },
    { name: "Screenings", href: "/admin/screenings", icon: <Calendar size={20} /> },
    { name: "Gallery", href: "/admin/gallery", icon: <ImageIcon size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#0B132B] flex flex-col md:flex-row mt-0 relative z-[60]">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0B132B] text-white flex flex-col shrink-0 min-h-screen sticky top-0 border-r border-white/10 shadow-2xl">
        <div className="p-6 border-b border-white/10 flex items-center gap-3">
          <div className="relative w-8 h-8">
            <Image src="/images/logo.png" alt="Logo" fill className="object-contain" />
          </div>
          <div>
            <h2 className="font-black text-lg uppercase tracking-wider leading-none">Admin Portal</h2>
            <p className="text-[10px] text-[#FDB913] font-bold mt-1 tracking-widest">REAL MADRID MUMBAI</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {nav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                  isActive 
                    ? "bg-[#00529F] text-white shadow-lg" 
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="flex items-center gap-3 px-4 py-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#00529F] flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div>
              <p className="text-xs font-bold truncate max-w-[120px]">{user.email}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Super Admin</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors font-bold text-sm w-full text-left">
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
