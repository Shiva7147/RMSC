"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, Megaphone } from "lucide-react";
import { MOCK_ANNOUNCEMENTS } from "@/lib/mockData";
import { toast } from "sonner";

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState(MOCK_ANNOUNCEMENTS);

  const handleDelete = (id: string) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
    toast.success("Announcement deleted successfully.");
  };

  const handleSave = () => {
    toast.success("Announcement saved successfully and published live.");
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Announcements</h1>
          <p className="text-gray-500">Manage community announcements and updates.</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-[#0B132B] text-white font-bold rounded-xl hover:bg-[#00529F] transition-colors shrink-0">
          <Plus size={20} /> New Announcement
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider">Title & Date</th>
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider">Category</th>
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider">Status</th>
                <th className="p-4 font-bold text-sm text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {announcements.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-[#0B132B] mb-1">{a.title}</div>
                    <div className="text-xs text-gray-500">{a.date}</div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-gray-600">{a.category}</span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${
                      a.priority === "Urgent" ? "bg-red-100 text-red-700" :
                      a.priority === "Important" ? "bg-yellow-100 text-yellow-700" :
                      "bg-blue-100 text-blue-700"
                    }`}>
                      {a.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase tracking-wider">
                      Published
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-[#00529F] transition-colors rounded-lg hover:bg-blue-50">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => handleDelete(a.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {announcements.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-gray-400">
                    <Megaphone className="mx-auto mb-4 opacity-50" size={32} />
                    <p>No announcements found.</p>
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
