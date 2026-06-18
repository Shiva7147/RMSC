"use client";

import { useState } from "react";
import { Plus, Trash2, ImageIcon, Upload } from "lucide-react";
import { MOCK_GALLERY } from "@/lib/mockData";
import { toast } from "sonner";

export default function AdminGallery() {
  const [gallery, setGallery] = useState(MOCK_GALLERY);

  const handleDelete = (id: string) => {
    setGallery(gallery.filter(g => g.id !== id));
    toast.success("Image removed from gallery.");
  };

  const handleUpload = () => {
    toast.success("Image uploaded successfully and published live.");
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tight">Gallery</h1>
          <p className="text-gray-500">Manage matchday photos and community moments.</p>
        </div>
        <button onClick={handleUpload} className="flex items-center gap-2 px-6 py-3 bg-[#0B132B] text-white font-bold rounded-xl hover:bg-[#00529F] transition-colors shrink-0">
          <Upload size={20} /> Upload Photos
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {gallery.map((item) => (
          <div key={item.id} className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="aspect-square relative overflow-hidden bg-gray-100">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors transform hover:scale-110"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <div className="text-[10px] font-bold text-[#00529F] uppercase tracking-wider mb-1">{item.category}</div>
              <h3 className="font-bold text-sm text-[#0B132B] mb-1 truncate">{item.title}</h3>
              <p className="text-xs text-gray-500 truncate">{item.eventName}</p>
            </div>
          </div>
        ))}
      </div>

      {gallery.length === 0 && (
        <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center text-gray-400 mt-8">
          <ImageIcon className="mx-auto mb-4 opacity-50" size={40} />
          <p className="text-lg">Gallery is empty.</p>
          <button className="mt-4 px-6 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-600">
            Upload your first image
          </button>
        </div>
      )}
    </div>
  );
}
