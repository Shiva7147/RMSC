"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success("Welcome back, Admin.");
      router.push("/admin");
    } catch (err: any) {
      toast.error(err.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B132B] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        <div className="text-center mb-10">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <Image src="/images/logo.png" alt="RMM Logo" fill className="object-contain drop-shadow-[0_0_15px_rgba(0,82,159,0.5)]" />
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tight text-white mb-2">Admin Portal</h1>
          <p className="text-gray-400 text-sm">Sign in to manage Real Madrid Mumbai</p>
        </div>

        <form onSubmit={handleLogin} className="glass-card p-8 rounded-3xl space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[#0B132B]/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FDB913] transition-colors"
              placeholder="admin@realmadridmumbai.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[#0B132B]/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FDB913] transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-[#FDB913] text-[#0B132B] font-black uppercase tracking-wider rounded-xl hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-[#0B132B]/20 border-t-[#0B132B] rounded-full animate-spin" />
            ) : (
              <><Lock size={18} /> Secure Login</>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-gray-600 mt-8 font-medium">
          Access is restricted to authorized personnel only.
        </p>
      </div>
    </div>
  );
}
