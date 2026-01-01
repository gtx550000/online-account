"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API Call
    setTimeout(() => {
      setIsLoading(false);
      router.push('/'); // ไปหน้า Dashboard
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50 font-sans">
      
      {/* === LEFT COLUMN: FORM === */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-16">
        <div className="w-full max-w-md space-y-8">
          
          {/* Logo & Header */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-lg">P</div>
               <span className="text-slate-900 font-bold text-xl tracking-tight">PeakForm</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">ยินดีต้อนรับกลับมา! 👋</h1>
            <p className="text-slate-500 mt-2 text-sm">กรอกข้อมูลเพื่อเข้าสู่ระบบจัดการเอกสารของคุณ</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">อีเมล (Email)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail size={18} className="text-slate-400" />
                </div>
                <input 
                  type="email" 
                  required
                  placeholder="name@company.com"
                  className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-slate-700">รหัสผ่าน (Password)</label>
                <Link href="#" className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline">ลืมรหัสผ่าน?</Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock size={18} className="text-slate-400" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition-all"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? <Loader2 size={20} className="animate-spin" /> : "เข้าสู่ระบบ"}
            </button>

          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-slate-50 text-slate-500">หรือดำเนินการต่อด้วย</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-lg shadow-sm bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
               <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12.0003 20.45c-4.67 0-8.4503-3.78-8.4503-8.45 0-4.67 3.7803-8.45 8.4503-8.45 4.67 0 8.4503 3.78 8.4503 8.45 0 4.67-3.7803 8.45-8.4503 8.45z" fill="#fff"/><path d="M22.5 12c0-.75-.06-1.48-.19-2.2H12v4.16h5.88c-.25 1.36-1.02 2.51-2.17 3.28v2.72h3.52c2.06-1.89 3.27-4.69 3.27-7.96z" fill="#4285F4"/><path d="M12 22.5c2.95 0 5.43-.98 7.24-2.66l-3.52-2.72c-.98.66-2.23 1.05-3.72 1.05-2.87 0-5.3-1.94-6.17-4.55H2.18v2.85C4.06 20.21 7.77 22.5 12 22.5z" fill="#34A853"/><path d="M5.83 13.62C5.61 12.96 5.49 12.26 5.49 11.54s.12-1.42.34-2.08V6.61H2.18C.79 9.38.79 13.7.79 13.7l3.65 2.85c.87-2.6 3.3-4.54 6.17-4.54z" fill="#FBBC05"/><path d="M12 5.38c1.61 0 3.05.55 4.19 1.64l3.14-3.14C17.43 2.05 14.95 1 12 1 7.77 1 4.06 3.29 2.18 6.61l3.65 2.85C6.7 6.86 9.13 4.92 12 4.92z" fill="#EA4335"/></svg>
               Google
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-lg shadow-sm bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
               <svg className="h-5 w-5" viewBox="0 0 23 23" fill="none"><path d="M0 0h10.97v10.96H0V0zm11.66 0h10.97v10.96H11.66V0zM0 11.66h10.97V22.63H0V11.66zm11.66 0h10.97V22.63H11.66V11.66z" fill="#5E5E5E"/></svg>
               Microsoft
            </button>
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-slate-600">
            ยังไม่มีบัญชีใช่ไหม?{' '}
            <Link href="/templmain/register" className="font-semibold text-blue-600 hover:text-blue-500 hover:underline">
              สร้างบัญชีใหม่
            </Link>
          </p>

        </div>
      </div>

      {/* === RIGHT COLUMN: BRANDING (Hidden on Mobile) === */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 text-white flex-col justify-center items-center p-12 relative overflow-hidden">
         {/* Background Decor */}
         <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
         <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20"></div>

         <div className="relative z-10 max-w-lg text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl mb-8 border border-white/10 shadow-xl">
               <CheckCircle2 size={32} className="text-green-400" />
            </div>
            <h2 className="text-3xl font-bold mb-4 leading-tight">จัดการเอกสารธุรกิจ<br/>ให้เป็นเรื่องง่าย</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
               ลดเวลาทำงานเอกสารด้วยระบบ AI OCR และ Template มาตรฐาน ช่วยให้ธุรกิจของคุณขับเคลื่อนได้เร็วขึ้น
            </p>
            
            {/* Feature List */}
            <div className="grid grid-cols-2 gap-4 text-left">
               <div className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div><span className="text-sm text-slate-300">สร้างใบเสนอราคาเร็ว</span></div>
               <div className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5"><div className="w-1.5 h-1.5 rounded-full bg-green-400"></div><span className="text-sm text-slate-300">OCR แม่นยำภาษาไทย</span></div>
               <div className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5"><div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div><span className="text-sm text-slate-300">ระบบฐานข้อมูลลูกค้า</span></div>
               <div className="flex items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5"><div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div><span className="text-sm text-slate-300">ส่งออก PDF ทันที</span></div>
            </div>
         </div>
      </div>

    </div>
  );
}