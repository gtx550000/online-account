"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, User, Eye, EyeOff, Loader2, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', terms: false });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.terms) {
        alert("กรุณายอมรับเงื่อนไขการใช้งาน");
        return;
    }
    setIsLoading(true);
    // Simulate API Call
    setTimeout(() => {
      setIsLoading(false);
      router.push('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50 font-sans">
      
      {/* === LEFT COLUMN: FORM === */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-16">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-lg">P</div>
               <span className="text-slate-900 font-bold text-xl tracking-tight">PeakForm</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">สร้างบัญชีผู้ใช้ใหม่ 🚀</h1>
            <p className="text-slate-500 mt-2 text-sm">เริ่มต้นใช้งานฟรี ไม่มีค่าใช้จ่ายแอบแฝง</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">ชื่อ-นามสกุล (Full Name)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><User size={18} className="text-slate-400" /></div>
                <input 
                  type="text" required placeholder="สมชาย ใจดี"
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">อีเมล (Email)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Mail size={18} className="text-slate-400" /></div>
                <input 
                  type="email" required placeholder="name@company.com"
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">รหัสผ่าน (Password)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock size={18} className="text-slate-400" /></div>
                <input 
                  type={showPassword ? "text" : "password"} required placeholder="ตั้งรหัสผ่านอย่างน้อย 8 ตัวอักษร"
                  className="block w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition-all"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
                  {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2">ต้องมีความยาวอย่างน้อย 8 ตัวอักษร</p>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start">
                <div className="flex h-5 items-center">
                    <input
                        id="terms" name="terms" type="checkbox"
                        checked={formData.terms}
                        onChange={(e) => setFormData({...formData, terms: e.target.checked})}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    />
                </div>
                <div className="ml-3 text-sm">
                    <label htmlFor="terms" className="text-slate-600 cursor-pointer">
                        ฉันยอมรับ <a href="#" className="font-medium text-blue-600 hover:underline">เงื่อนไขการใช้งาน</a> และ <a href="#" className="font-medium text-blue-600 hover:underline">นโยบายความเป็นส่วนตัว</a>
                    </label>
                </div>
            </div>

            <button 
              type="submit" disabled={isLoading}
              className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? <Loader2 size={20} className="animate-spin" /> : "สร้างบัญชี"}
            </button>

          </form>

          <p className="text-center text-sm text-slate-600">
            มีบัญชีอยู่แล้ว?{' '}
            <Link href="/templmain/login" className="font-semibold text-blue-600 hover:text-blue-500 hover:underline">
              เข้าสู่ระบบ
            </Link>
          </p>

        </div>
      </div>

      {/* === RIGHT COLUMN: BRANDING (Reused Style) === */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 text-white flex-col justify-center items-center p-12 relative overflow-hidden">
         <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
         <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
         <div className="relative z-10 max-w-lg">
            <h2 className="text-3xl font-bold mb-6">เข้าร่วมกับธุรกิจกว่า 10,000+ แห่ง</h2>
            <div className="space-y-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">JD</div>
                    <div>
                        <p className="text-sm text-slate-300">PeakForm ช่วยลดเวลาการทำเอกสารของทีมบัญชีเราได้มากกว่า 50% ตั้งแต่เดือนแรกที่ใช้</p>
                        <p className="text-xs text-slate-500 mt-1 font-semibold">John Doe, CEO of TechStart</p>
                    </div>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">SM</div>
                    <div>
                        <p className="text-sm text-slate-300">ระบบ OCR อ่านภาษาไทยได้แม่นยำมาก ไม่ต้องมานั่งพิมพ์ใหม่ทีละตัว</p>
                        <p className="text-xs text-slate-500 mt-1 font-semibold">Sarah M., Freelance Designer</p>
                    </div>
                </div>
            </div>
         </div>
      </div>

    </div>
  );
}