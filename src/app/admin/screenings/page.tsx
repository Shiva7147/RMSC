"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, Calendar, Star } from "lucide-react";
import { MOCK_SCREENINGS } from "@/lib/mockData";
import { toast } from "sonner";

export default function AdminScreenings() {
  const [screenings, setScreenings] = useState(MOCK_SCREENINGS);

  const handleDelete = (id: string) => {
    setScreenings(screenings.filter(s => s.id !== id));
    toast.success("Screening deleted successfully.");
  };

  const handleSave = () => {
    toast.success("Screening saved successfully and published live.");
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Screenings</h1>
          <p className="text-gray-500">Manage upcoming matchday screenings and RSVPs.</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-[#0B132B] text-white font-bold rounded-xl hover:bg-[#00529F] transition-colors shrink-0">
          <Plus size={20} /> Create Screening
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider">Match & Poster</th>
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider">Date & Time</th>
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider">Venue</th>
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider">Status</th>
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {screenings.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img src={s.posterUrl} alt="Poster" className="w-16 h-20 object-cover rounded-lg shrink-0 border border-gray-200" />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-[#0B132B] line-clamp-1">{s.matchTitle}</span>
                          {s.id === "1" && <Star size={14} className="text-[#FDB913] fill-[#FDB913]" />}
                        </div>
                        <div className="text-xs text-gray-500">{s.competition}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-gray-800">{s.date}</div>
                    <div className="text-xs text-gray-500">{s.time}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-gray-800">{s.venueName}</div>
                    <div className="text-xs text-gray-500 truncate max-w-[200px]">{s.address}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${
                      s.status === "Upcoming" ? "bg-[#00529F]/10 text-[#00529F]" : "bg-gray-100 text-gray-600"
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-[#00529F] transition-colors rounded-lg hover:bg-blue-50" title="Edit">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => handleDelete(s.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {screenings.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-gray-400">
                    <Calendar className="mx-auto mb-4 opacity-50" size={32} />
                    <p>No screenings found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
