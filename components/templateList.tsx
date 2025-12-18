"use client";

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Pencil, 
  Trash2, 
  FilePlus, 
  LayoutTemplate,
  ChevronLeft // เพิ่ม Icon สำหรับปุ่มย้อนกลับ
} from 'lucide-react';
import Link from 'next/link';

// --- Type Definitions ---
type DocType = 'Quotation' | 'Invoice' | 'Receipt' | 'Tax Invoice';

interface Template {
  id: string;
  name: string;
  type: DocType;
  updatedAt: string;
  thumbnailColor: string;
}

// --- Mock Data ---
const MOCK_TEMPLATES: Template[] = [
  { id: '1', name: 'ฟอร์มใบเสนอราคา (มาตรฐาน)', type: 'Quotation', updatedAt: '12 ธ.ค. 2025', thumbnailColor: 'bg-blue-50' },
  { id: '2', name: 'ใบแจ้งหนี้ / ใบวางบิล', type: 'Invoice', updatedAt: '10 ธ.ค. 2025', thumbnailColor: 'bg-orange-50' },
  { id: '3', name: 'ใบเสร็จรับเงิน (อย่างย่อ)', type: 'Receipt', updatedAt: '08 ธ.ค. 2025', thumbnailColor: 'bg-green-50' },
  { id: '4', name: 'ใบกำกับภาษีเต็มรูป', type: 'Tax Invoice', updatedAt: '01 ธ.ค. 2025', thumbnailColor: 'bg-purple-50' },
  { id: '5', name: 'ใบเสนอราคา (โปรเจกต์)', type: 'Quotation', updatedAt: '28 พ.ย. 2025', thumbnailColor: 'bg-blue-50' },
];

export default function TemplateListPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  // --- Filtering Logic ---
  const filteredTemplates = MOCK_TEMPLATES.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || template.type === filterType;
    return matchesSearch && matchesType;
  });

  // --- Helper for Badge Colors ---
  const getBadgeStyle = (type: DocType) => {
    switch (type) {
      case 'Quotation': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Invoice': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Receipt': return 'bg-green-100 text-green-700 border-green-200';
      case 'Tax Invoice': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      
      {/* --- Top Header (Updated Style) --- */}
      <header className="sticky top-0 bg-white z-20 px-6 py-4 border-b border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
            {/* Back Button to Dashboard */}
            <Link 
              href="/templmain/mainall" 
              className="p-2 -ml-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft size={24} />
            </Link>
            
            {/* Title & Subtitle */}
            <div>
               <h1 className="text-lg font-bold text-slate-800 leading-tight">จัดการแบบฟอร์ม (Templates)</h1>
               <p className="text-xs text-slate-500">เลือกเทมเพลตเพื่อเริ่มสร้างเอกสาร หรือแก้ไข Layout</p>
            </div>
        </div>

        {/* Primary Action */}
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm">
          <Plus size={18} />
          <span className="hidden sm:inline">สร้างแบบฟอร์มใหม่</span>
        </button>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* --- Filters & Controls --- */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          
          {/* Search */}
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="ค้นหาชื่อแบบฟอร์ม..."
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-shadow"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-48">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter size={16} className="text-slate-400" />
              </div>
              <select
                className="block w-full pl-9 pr-8 py-2 border border-slate-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm appearance-none cursor-pointer"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="All">ทั้งหมด</option>
                <option value="Quotation">ใบเสนอราคา</option>
                <option value="Invoice">ใบแจ้งหนี้</option>
                <option value="Receipt">ใบเสร็จรับเงิน</option>
                <option value="Tax Invoice">ใบกำกับภาษี</option>
              </select>
            </div>
          </div>
        </div>

        {/* --- Content Area --- */}
        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in zoom-in duration-300">
            {filteredTemplates.map((template) => (
              <div 
                key={template.id} 
                className="group bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col overflow-hidden cursor-pointer"
              >
                {/* Card Header / Preview */}
                <div className={`h-40 ${template.thumbnailColor} relative flex items-center justify-center border-b border-slate-100 group-hover:opacity-90 transition-opacity`}>
                  {/* Badge */}
                  <span className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getBadgeStyle(template.type)} shadow-sm z-10`}>
                    {template.type}
                  </span>
                  
                  {/* Mock Document Preview */}
                  <div className="w-24 h-32 bg-white shadow-sm border border-slate-200 rounded-sm flex flex-col gap-2 p-2 opacity-80 group-hover:scale-105 group-hover:-rotate-1 transition-all duration-300 origin-bottom">
                     <div className="h-2 w-12 bg-slate-200 rounded-sm"></div>
                     <div className="h-2 w-full bg-slate-100 rounded-sm"></div>
                     <div className="h-2 w-16 bg-slate-100 rounded-sm"></div>
                     <div className="mt-auto h-8 w-full bg-slate-50 rounded-sm border border-slate-100"></div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-base font-semibold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors truncate">
                    {template.name}
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    แก้ไขล่าสุด: {template.updatedAt}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
                    <button 
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-600 px-2 py-1.5 rounded hover:bg-slate-50 transition-colors"
                      title="ออกเอกสาร"
                    >
                      <FilePlus size={14} />
                      ใช้ออกเอกสาร
                    </button>

                    <div className="flex items-center gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="แก้ไข">
                        <Pencil size={14} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="ลบ">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* --- Empty State --- */
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg border-2 border-dashed border-slate-200">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <LayoutTemplate size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">ยังไม่มีแบบฟอร์ม</h3>
            <p className="text-slate-500 text-sm mt-1 mb-6">เริ่มสร้างแบบฟอร์มแรกของคุณ หรืออัปโหลดเทมเพลต</p>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
              <Plus size={18} />
              <span>สร้างแบบฟอร์มใหม่</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}