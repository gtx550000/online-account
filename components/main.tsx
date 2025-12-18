"use client";

import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, FileText, UploadCloud, Settings, LogOut, 
  Plus, FileCheck, Clock, MoreHorizontal, Search, Bell, ChevronRight,
  TrendingUp, Users, AlertCircle, DollarSign
} from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans flex text-slate-900">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-lg mr-3">P</div>
          <span className="text-white font-semibold text-lg tracking-tight">PeakForm</span>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          <NavItem icon={<LayoutDashboard size={20}/>} label="หน้าหลัก (Dashboard)" active />
          <NavItem icon={<FileText size={20}/>} label="แบบฟอร์ม (Templates)" href="/templmain/listfrom" />
          <NavItem icon={<FileCheck size={20}/>} label="เอกสารทั้งหมด (Documents)" />
          <NavItem icon={<UploadCloud size={20}/>} label="นำเข้า OCR (Import)" href="/templmain/upload" />
          <div className="pt-6 pb-2"><p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">การตั้งค่า</p></div>
          <NavItem icon={<Settings size={20}/>} label="ตั้งค่าองค์กร" />
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center gap-3 w-full hover:bg-slate-800 p-2 rounded-md transition-colors">
            <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs text-white">JS</div>
            <div className="text-left flex-1"><p className="text-sm font-medium text-white">John Smith</p><p className="text-xs text-slate-500">Admin</p></div>
            <LogOut size={16} className="text-slate-500 hover:text-slate-300" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-8">
          <div className="w-full max-w-md relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
             <input type="text" placeholder="ค้นหาเอกสาร..." className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all placeholder-slate-400" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <span className="text-sm font-medium text-slate-700 hidden sm:block">Acme Co., Ltd.</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            
            {/* 1. Header & Date */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                  <h1 className="text-2xl font-bold text-slate-800">สวัสดี, คุณ John 👋</h1>
                  <p className="text-slate-500 mt-1">นี่คือภาพรวมเอกสารของคุณในวันนี้</p>
              </div>
              <div className="text-sm text-slate-500 bg-white px-3 py-1.5 rounded-md border border-slate-200 shadow-sm">
                  18 ธันวาคม 2025
              </div>
            </div>

            {/* [NEW] 2. Overview Stats Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">รายรับเดือนนี้</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">฿124,500</h3>
                        <p className="text-xs text-green-600 flex items-center gap-1 mt-2 font-medium">
                            <TrendingUp size={14}/> +12% จากเดือนก่อน
                        </p>
                    </div>
                    <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                        <DollarSign size={24} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">รอตรวจสอบ OCR</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">3 รายการ</h3>
                        <p className="text-xs text-orange-600 flex items-center gap-1 mt-2 font-medium">
                            <AlertCircle size={14}/> ต้องการการกระทำ
                        </p>
                    </div>
                    <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
                        <UploadCloud size={24} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">ลูกค้าทั้งหมด</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">48 ราย</h3>
                        <p className="text-xs text-slate-400 mt-2">Active Clients</p>
                    </div>
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                        <Users size={24} />
                    </div>
                </div>
            </section>

            {/* 3. Quick Actions */}
            <section>
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">เมนูด่วน (Quick Actions)</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link href="/templmain/inputfrom" className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col items-start relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><FileText size={64} className="text-blue-600" /></div>
                   <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Plus size={24} /></div>
                   <h3 className="font-semibold text-slate-900 text-lg">สร้างใบแจ้งหนี้</h3><p className="text-slate-500 text-sm mt-1">ออกเอกสารใหม่จากเทมเพลตมาตรฐาน</p>
                </Link>
                <Link href="/templmain/ocr" className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-purple-300 transition-all flex flex-col items-start relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><UploadCloud size={64} className="text-purple-600" /></div>
                   <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><UploadCloud size={24} /></div>
                   <h3 className="font-semibold text-slate-900 text-lg">สแกนเอกสาร (OCR)</h3><p className="text-slate-500 text-sm mt-1">แปลงรูปภาพหรือ PDF เป็นข้อมูลดิจิทัล</p>
                </Link>
                <Link href="/templates" className="group bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-orange-300 transition-all flex flex-col items-start relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><LayoutDashboard size={64} className="text-orange-600" /></div>
                   <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Settings size={24} /></div>
                   <h3 className="font-semibold text-slate-900 text-lg">จัดการแบบฟอร์ม</h3><p className="text-slate-500 text-sm mt-1">แก้ไข Layout หรือเพิ่มเทมเพลตใหม่</p>
                </Link>
              </div>
            </section>

            {/* [NEW] 4. Recent Documents Table */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
               <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                 <h2 className="font-bold text-slate-800 flex items-center gap-2">
                   <Clock size={18} className="text-slate-400"/>
                   เอกสารล่าสุด (Recent Activity)
                 </h2>
                 <Link href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center hover:underline">
                    ดูทั้งหมด <ChevronRight size={16} />
                 </Link>
               </div>
               
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 uppercase tracking-wider text-xs border-b border-slate-200">
                        <th className="px-6 py-3 font-semibold">ชื่อเอกสาร / เลขที่</th>
                        <th className="px-6 py-3 font-semibold">ลูกค้า</th>
                        <th className="px-6 py-3 font-semibold">สถานะ</th>
                        <th className="px-6 py-3 font-semibold text-right">ยอดรวม</th>
                        <th className="px-6 py-3 font-semibold text-right"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                             <div className="p-2 bg-blue-50 text-blue-600 rounded-md"><FileText size={18} /></div>
                             <div><p className="font-medium text-slate-900">INV-2025001</p><p className="text-xs text-slate-500">วันนี้, 10:30 น.</p></div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600">บริษัท เอซีเม จำกัด</td>
                        <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">ชำระแล้ว</span></td>
                        <td className="px-6 py-4 text-right font-medium text-slate-900">฿15,000.00</td>
                        <td className="px-6 py-4 text-right"><button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={18}/></button></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                             <div className="p-2 bg-purple-50 text-purple-600 rounded-md"><UploadCloud size={18} /></div>
                             <div><p className="font-medium text-slate-900">สแกนใบเสร็จ (รอตรวจสอบ)</p><p className="text-xs text-slate-500">เมื่อวาน, 16:45 น.</p></div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600">ร้านกาแฟ สมายล์</td>
                        <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">รอ OCR</span></td>
                        <td className="px-6 py-4 text-right font-medium text-slate-900">฿120.00</td>
                        <td className="px-6 py-4 text-right"><button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={18}/></button></td>
                      </tr>
                    </tbody>
                 </table>
               </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false, href = "#" }: { icon: React.ReactNode, label: string, active?: boolean, href?: string }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group ${active ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
      <span className={`${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </Link>
  );
}