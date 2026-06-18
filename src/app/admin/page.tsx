"use client";

import { Megaphone, Calendar, ImageIcon, Activity } from "lucide-react";
import { MOCK_ANNOUNCEMENTS, MOCK_SCREENINGS, MOCK_GALLERY } from "@/lib/mockData";

export default function AdminOverview() {
  const stats = [
    { label: "Total Announcements", value: MOCK_ANNOUNCEMENTS.length, icon: <Megaphone size={24} className="text-blue-600" />, color: "bg-blue-100" },
    { label: "Upcoming Screenings", value: MOCK_SCREENINGS.filter(s => s.status === "Upcoming").length, icon: <Calendar size={24} className="text-emerald-600" />, color: "bg-emerald-100" },
    { label: "Gallery Items", value: MOCK_GALLERY.length, icon: <ImageIcon size={24} className="text-purple-600" />, color: "bg-purple-100" },
    { label: "Active Members", value: "1,204", icon: <Activity size={24} className="text-amber-600" />, color: "bg-amber-100" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-black mb-8 uppercase tracking-tight">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-black text-[#0B132B]">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recent Announcements</h2>
            <button className="text-sm font-bold text-[#00529F] hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {MOCK_ANNOUNCEMENTS.map((a) => (
              <div key={a.id} className="p-4 border border-gray-100 rounded-xl flex justify-between items-center bg-gray-50">
                <div>
                  <h3 className="font-bold text-sm">{a.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{a.date}</p>
                </div>
                <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs font-bold rounded-md uppercase">Published</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Upcoming Screenings</h2>
            <button className="text-sm font-bold text-[#00529F] hover:underline">Manage</button>
          </div>
          <div className="space-y-4">
            {MOCK_SCREENINGS.filter(s => s.status === "Upcoming").map((s) => (
              <div key={s.id} className="p-4 border border-gray-100 rounded-xl flex items-center gap-4 bg-gray-50">
                <img src={s.posterUrl} alt="" className="w-16 h-16 object-cover rounded-lg shrink-0" />
                <div>
                  <h3 className="font-bold text-sm line-clamp-1">{s.matchTitle}</h3>
                  <p className="text-xs text-gray-500 mt-1">{s.date} · {s.venueName}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
