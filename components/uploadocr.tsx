"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  UploadCloud, FileText, Image as ImageIcon, X, ChevronLeft, Info,
  CheckCircle2, Loader2, AlertCircle, FileInput, Wand2, Check,
  User, MapPin, Building2, Save, Eye, Plus, Trash2, GripVertical, CreditCard, Calendar
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// --- Types ---
type UploadState = "idle" | "preview" | "processing" | "completed";
type DocType = "Quotation" | "Invoice" | "Receipt" | "Tax Invoice";

export default function UploadTemplatePage() {
  const router = useRouter();

  // --- States ---
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'original'>('preview');

  // Form Data (รวม Items และการคำนวณ)
  const [formData, setFormData] = useState({
    // Metadata
    invoiceNo: "INV-000001",
    issueDate: "2024-01-24",
    dueDate: "2025-02-07",
    
    // Client
    clientName: "Kappy Bara",
    email: "Pay@Kappybara.ai",
    
    // Billing
    company: "Kappy Bara Co., Ltd.",
    address: "95-1249 Meheula Pkwy",
    city: "Mililani",
    state: "Hawaii",
    zip: "94016",
    country: "United States",
    taxId: "0123892V",

    // Items (Mock Data from OCR)
    items: [
       { id: 1, desc: "UI Design Work", qty: 2, price: 1000 },
       { id: 2, desc: "No-code Development", qty: 1, price: 1500 }
    ]
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  // --- Calculations ---
  const subtotal = formData.items.reduce((sum, item) => sum + (Number(item.qty) * Number(item.price)), 0);
  const tax = subtotal * 0.07; // VAT 7%
  const total = subtotal + tax;

  // --- Step Logic ---
  const currentStep = useMemo(() => {
    switch (uploadState) {
      case "idle": return 1;
      case "preview": return 2;
      case "processing": 
      case "completed": return 3;
      default: return 1;
    }
  }, [uploadState]);

  const previewUrl = useMemo(() => {
    if (!file) return null;
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [previewUrl]);

  // --- Handlers ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (id: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const addItem = () => {
    const newId = formData.items.length > 0 ? Math.max(...formData.items.map(i => i.id)) + 1 : 1;
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { id: newId, desc: '', qty: 1, price: 0 }]
    }));
  };

  const removeItem = (id: number) => {
    setFormData(prev => ({ ...prev, items: prev.items.filter(item => item.id !== id) }));
  };

  const handleFile = (selectedFile: File) => {
    setFile(selectedFile);
    setUploadState("preview");
  };

  const handleDrag = useCallback((e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); if (e.type === "dragenter" || e.type === "dragover") setDragActive(true); if (e.type === "dragleave") setDragActive(false); }, []);
  const handleDrop = useCallback((e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); setDragActive(false); const f = e.dataTransfer.files?.[0]; if (f) handleFile(f); }, []);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if (f) handleFile(f); };
  const openFilePicker = () => fileInputRef.current?.click();
  
  const startOCRProcess = async () => { 
    if (!file) return; 
    setUploadState("processing"); 
    timerRef.current = window.setTimeout(() => { setUploadState("completed"); }, 2500); 
  };

  // --- Styles ---
  const inputClass = "mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition-all";
  const labelClass = "block text-sm font-medium text-slate-700";
  const sectionTitleClass = "text-base font-semibold text-slate-800 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100";

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4 sticky top-0 z-20 shadow-sm">
        <Link href="/templmain/mainall" className="p-2 -ml-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </Link>
        <div>
          <h1 className="text-lg font-bold text-slate-800">สร้างเทมเพลตใหม่ (OCR Import)</h1>
          <p className="text-xs text-slate-500">แปลงไฟล์เอกสารรูปภาพหรือ PDF ให้เป็นแบบฟอร์ม</p>
        </div>
      </header>

      {/* Step Indicator */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 z-10">
        <div className="max-w-3xl mx-auto relative flex justify-between items-start">
          <div className="absolute top-4 left-0 w-full h-1 bg-slate-100 -z-10 -translate-y-1/2 rounded-full"></div>
          <div 
            className="absolute top-4 left-0 h-1 bg-blue-600 -z-10 -translate-y-1/2 rounded-full transition-all duration-500 ease-in-out" 
            style={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%' }}
          ></div>
          <StepItem stepNumber={1} currentStep={currentStep} label="อัปโหลดไฟล์" icon={<UploadCloud size={16} />} />
          <StepItem stepNumber={2} currentStep={currentStep} label="ตรวจสอบข้อมูล" icon={<FileInput size={16} />} />
          <StepItem stepNumber={3} currentStep={currentStep} label="บันทึกเทมเพลต" icon={<Wand2 size={16} />} />
        </div>
      </div>

      <main className={`flex-1 flex flex-col ${uploadState === 'idle' ? 'items-center justify-center p-6' : ''} w-full mx-auto`}>
        
        {/* --- STATE 1: IDLE --- */}
        {uploadState === "idle" && (
          <div className="w-full max-w-2xl animate-in fade-in zoom-in duration-300 mt-10">
            <div className={`relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer ${dragActive ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50"}`} onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop} onClick={openFilePicker}>
               <input ref={fileInputRef} type="file" className="hidden" accept=".pdf,.jpg,.png" onChange={handleFileChange} />
               <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6"><UploadCloud size={32} /></div>
               <h3 className="text-xl font-semibold text-slate-800 mb-2">อัปโหลด PDF หรือถ่ายรูปเอกสาร</h3>
               <p className="text-slate-500 mb-8">ลากไฟล์มาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์</p>
               <button className="bg-white border border-slate-300 text-slate-700 px-6 py-2.5 rounded-md font-medium shadow-sm">เลือกไฟล์จากเครื่อง</button>
            </div>
          </div>
        )}

        {/* --- STATE 2: PREVIEW & VERIFICATION --- */}
        {uploadState === "preview" && file && (
          <div className="flex flex-col lg:flex-row h-[calc(100vh-140px)] animate-in fade-in duration-500">
            
            {/* === LEFT: FORM INPUTS (Full Detail) === */}
            <div className="w-full lg:w-1/2 overflow-y-auto bg-white border-r border-slate-200">
              <div className="p-8 max-w-xl mx-auto space-y-10">
                
                {/* 1. Header & Dates */}
                <section>
                    <h2 className={sectionTitleClass}><FileText size={18} className="text-blue-600" /> ข้อมูลเอกสาร (Document Info)</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className={labelClass}>เลขที่เอกสาร</label><input type="text" name="invoiceNo" value={formData.invoiceNo} onChange={handleInputChange} className={inputClass} /></div>
                        <div><label className={labelClass}>วันที่ออกเอกสาร</label><input type="date" name="issueDate" value={formData.issueDate} onChange={handleInputChange} className={inputClass} /></div>
                        <div><label className={labelClass}>วันครบกำหนด</label><input type="date" name="dueDate" value={formData.dueDate} onChange={handleInputChange} className={inputClass} /></div>
                    </div>
                </section>

                {/* 2. Client Info */}
                <section>
                    <div className="flex items-center justify-between mb-2">
                        <h2 className={sectionTitleClass}><User size={18} className="text-blue-600" /> ข้อมูลลูกค้า (Client)</h2>
                        <span className="px-2.5 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1"><Wand2 size={10}/> Auto-filled</span>
                    </div>
                    <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 mb-4 flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold border border-blue-100">KB</div>
                       <div><p className="font-semibold text-slate-900">{formData.clientName}</p><p className="text-xs text-slate-500">{formData.email}</p></div>
                    </div>
                    <div><label className={labelClass}>อีเมลลูกค้า</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} className={inputClass} /></div>
                </section>

                {/* 3. Billing Details */}
                <section>
                     <h2 className={sectionTitleClass}><Building2 size={18} className="text-blue-600"/> รายละเอียดการออกบิล (Billing)</h2>
                     <div className="space-y-4">
                        <div><label className={labelClass}>ชื่อบริษัท</label><input type="text" name="company" value={formData.company} onChange={handleInputChange} className={inputClass} /></div>
                        <div><label className={labelClass}>ที่อยู่</label><input type="text" name="address" value={formData.address} onChange={handleInputChange} className={inputClass} /></div>
                        <div className="grid grid-cols-2 gap-4">
                           <div><label className={labelClass}>เมือง / เขต</label><input type="text" name="city" value={formData.city} onChange={handleInputChange} className={inputClass} /></div>
                           <div><label className={labelClass}>จังหวัด</label><input type="text" name="state" value={formData.state} onChange={handleInputChange} className={inputClass} /></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div><label className={labelClass}>รหัสไปรษณีย์</label><input type="text" name="zip" value={formData.zip} onChange={handleInputChange} className={inputClass} /></div>
                           <div><label className={labelClass}>ประเทศ</label><select name="country" value={formData.country} onChange={handleInputChange} className={inputClass}><option>United States</option><option>Thailand</option></select></div>
                        </div>
                        <div><label className={labelClass}>เลขผู้เสียภาษี</label><input type="text" name="taxId" value={formData.taxId} onChange={handleInputChange} className={inputClass} /></div>
                     </div>
                </section>

                {/* 4. Items (Editable) */}
                <section>
                    <h2 className={sectionTitleClass}><CreditCard size={18} className="text-blue-600"/> รายการสินค้า (Items)</h2>
                    <div className="space-y-3">
                        {formData.items.map((item) => (
                            <div key={item.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50/30 relative group">
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-xs font-medium text-slate-500">รายละเอียด</label>
                                        <input type="text" value={item.desc} onChange={(e) => handleItemChange(item.id, 'desc', e.target.value)} className="block w-full border-slate-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500 mt-1" />
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="w-24">
                                            <label className="text-xs font-medium text-slate-500">จำนวน</label>
                                            <input type="number" value={item.qty} onChange={(e) => handleItemChange(item.id, 'qty', Number(e.target.value))} className="block w-full border-slate-300 rounded text-sm text-right mt-1" />
                                        </div>
                                        <div className="flex-1">
                                            <label className="text-xs font-medium text-slate-500">ราคา/หน่วย</label>
                                            <input type="number" value={item.price} onChange={(e) => handleItemChange(item.id, 'price', Number(e.target.value))} className="block w-full border-slate-300 rounded text-sm text-right mt-1" />
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => removeItem(item.id)} className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded"><Trash2 size={14}/></button>
                            </div>
                        ))}
                        <button onClick={addItem} className="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all text-sm font-medium flex items-center justify-center gap-2"><Plus size={16}/> เพิ่มรายการ</button>
                    </div>
                </section>

                <div className="sticky bottom-0 bg-white py-4 border-t border-slate-100 flex gap-3 mt-8">
                     <button onClick={startOCRProcess} className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg font-medium shadow-sm transition-all">บันทึกและสร้างเอกสาร</button>
                </div>
              </div>
            </div>

            {/* === RIGHT: LIVE PREVIEW === */}
            <div className="hidden lg:block w-1/2 bg-slate-100/80 border-l border-slate-200 relative overflow-y-auto p-8">
               {/* View Toggle */}
               <div className="absolute top-6 right-6 z-10 flex bg-white rounded-lg shadow-sm border border-slate-200 p-1">
                  <button onClick={() => setViewMode('preview')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-2 ${viewMode === 'preview' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}><FileText size={14}/> ตัวอย่าง</button>
                  <button onClick={() => setViewMode('original')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-2 ${viewMode === 'original' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}><Eye size={14}/> ต้นฉบับ</button>
               </div>

               {viewMode === 'original' ? (
                 <div className="w-full h-full flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={previewUrl ?? ""} alt="Original" className="max-w-full shadow-lg rounded border border-slate-300 bg-white" />
                 </div>
               ) : (
                 <div className="w-full max-w-[650px] mx-auto bg-white shadow-xl rounded-sm min-h-[800px] p-10 text-slate-800 text-sm animate-in zoom-in-95 duration-300">
                    
                    {/* Invoice Header */}
                    <div className="flex justify-between items-start mb-10 border-b border-slate-100 pb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-900 rounded flex items-center justify-center text-white font-bold text-lg">A</div>
                            <span className="font-bold text-lg text-slate-800">Ace Studio</span>
                        </div>
                        <div className="text-right flex gap-8 text-xs">
                            <div><p className="text-slate-400 uppercase tracking-wider mb-1">Invoice No.</p><p className="font-mono font-bold text-lg text-slate-900">{formData.invoiceNo}</p></div>
                            <div><p className="text-slate-400 uppercase tracking-wider mb-1">Issued</p><p className="font-medium text-slate-900">{formData.issueDate}</p></div>
                            <div><p className="text-slate-400 uppercase tracking-wider mb-1">Due Date</p><p className="font-medium text-slate-900">{formData.dueDate}</p></div>
                        </div>
                    </div>

                    {/* From / To */}
                    <div className="grid grid-cols-2 gap-10 mb-10">
                        <div>
                            <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-4 flex items-center gap-2"><MapPin size={12}/> From</h3>
                            <div className="space-y-1"><p className="font-bold text-base text-slate-900">Ace Studio</p><p className="text-slate-500">Turkey</p></div>
                        </div>
                        <div className="bg-blue-50/30 -m-4 p-4 rounded-lg border border-blue-100/50">
                            <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-4 flex items-center gap-2"><MapPin size={12}/> Bill To</h3>
                            <div className="space-y-1">
                                <p className="font-bold text-base text-blue-900">{formData.clientName || '...'}</p>
                                <p className="text-slate-600">{formData.address}</p>
                                <p className="text-slate-600">{formData.city}, {formData.state} {formData.zip}</p>
                                <p className="text-slate-600">{formData.country}</p>
                            </div>
                        </div>
                    </div>

                    {/* Dynamic Items Table */}
                    <div className="mb-8">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider">
                                    <th className="py-3 font-medium">Description</th>
                                    <th className="py-3 font-medium text-center">QTY</th>
                                    <th className="py-3 font-medium text-right">Price</th>
                                    <th className="py-3 font-medium text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="text-slate-700 divide-y divide-slate-100">
                                {formData.items.map((item) => (
                                    <tr key={item.id}>
                                        <td className="py-3 font-medium">{item.desc || <span className="italic text-slate-300">ระบุชื่อสินค้า...</span>}</td>
                                        <td className="py-3 text-center">{item.qty}</td>
                                        <td className="py-3 text-right">{item.price.toLocaleString()}</td>
                                        <td className="py-3 text-right font-semibold">{(item.qty * item.price).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {formData.items.length === 0 && <div className="py-4 text-center text-slate-400 italic text-xs">ไม่มีรายการสินค้า</div>}
                    </div>

                    {/* Totals Section */}
                    <div className="flex justify-end mb-12">
                        <div className="w-64 space-y-2">
                            <div className="flex justify-between text-slate-600 text-sm"><span>Subtotal</span><span>{subtotal.toLocaleString()}</span></div>
                            <div className="flex justify-between text-slate-600 text-sm"><span>VAT (7%)</span><span>{tax.toLocaleString(undefined, {maximumFractionDigits: 2})}</span></div>
                            <div className="flex justify-between text-lg font-bold text-slate-900 pt-3 border-t border-slate-200">
                                <span>Total</span>
                                <span>{total.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-slate-100 pt-8 mt-auto grid grid-cols-2 gap-8">
                        <div><h4 className="font-medium text-slate-900 mb-2 text-xs uppercase">Payable IN</h4><p className="text-xs text-slate-500">Bank Transfer / USDT</p></div>
                        <div><h4 className="font-medium text-slate-900 mb-2 text-xs uppercase">Instructions</h4><p className="text-xs text-slate-500 leading-relaxed">Please include invoice number {formData.invoiceNo} in transaction.</p></div>
                    </div>
                 </div>
               )}
            </div>
          </div>
        )}

        {/* --- PROCESSING & COMPLETED STATES --- */}
        {(uploadState === "processing" || uploadState === "completed") && (
             <div className="flex-1 flex flex-col items-center justify-center p-6 min-h-[500px]">
                {uploadState === "processing" ? (
                   <><Loader2 size={48} className="text-blue-600 animate-spin mb-4" /><h2 className="text-2xl font-bold text-slate-800">กำลังบันทึกเทมเพลต...</h2></>
                ) : (
                   <div className="flex flex-col items-center animate-in zoom-in">
                     <CheckCircle2 size={64} className="text-green-500 mb-4" />
                     <h2 className="text-2xl font-bold text-slate-800">เสร็จสมบูรณ์!</h2>
                     <p className="text-slate-500 mb-6">สร้างเอกสาร {formData.invoiceNo} เรียบร้อยแล้ว</p>
                     <button onClick={() => router.push('/templmain/mainall')} className="text-blue-600 font-medium hover:underline">กลับไปหน้ารวม</button>
                   </div>
                )}
             </div>
        )}
      </main>
    </div>
  );
}

// Sub-component
function StepItem({ stepNumber, currentStep, label, icon }: any) {
    const isCompleted = currentStep > stepNumber;
    const isActive = currentStep === stepNumber;
    return (
        <div className="relative flex flex-col items-center z-10">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${isActive ? 'bg-white border-blue-600 text-blue-600 shadow-md scale-110' : isCompleted ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-300'}`}>
                {isCompleted ? <Check size={14} /> : icon}
            </div>
            <span className={`mt-2 text-xs font-medium ${isActive ? 'text-blue-700' : isCompleted ? 'text-blue-600' : 'text-slate-400'}`}>{label}</span>
        </div>
    );
}