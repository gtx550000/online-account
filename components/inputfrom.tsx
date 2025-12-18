"use client";

import React, { useState } from 'react';
import { 
  ChevronLeft, User, Building2, MapPin, CreditCard, 
  Calendar, FileText, Plus, Trash2, GripVertical 
} from 'lucide-react';
import Link from 'next/link';

export default function CreateInvoicePage() {
  // --- State ---
  const [formData, setFormData] = useState({
    // Client & Billing
    clientName: 'Kappy Bara', 
    clientEmail: 'Pay@Kappybara.ai', 
    companyName: 'Kappy Bara Co., Ltd.',
    address: '95-1249 Meheula Pkwy', 
    city: 'Mililani', 
    state: 'Hawaii', 
    zip: '94016', 
    country: 'United States',
    taxId: '0123892V', 
    
    // Invoice Metadata
    invoiceNumber: 'INV-000001', 
    issueDate: '2024-01-24', 
    dueDate: '2025-02-07',

    // Line Items
    items: [
      { id: 1, description: 'UI Design Service', qty: 1, price: 15000 },
      { id: 2, description: 'Website Development (Next.js)', qty: 1, price: 45000 }
    ]
  });

  // --- Handlers ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (id: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const addItem = () => {
    const newId = formData.items.length > 0 ? Math.max(...formData.items.map(i => i.id)) + 1 : 1;
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { id: newId, description: '', qty: 1, price: 0 }]
    }));
  };

  const removeItem = (id: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  // --- Calculations ---
  const subtotal = formData.items.reduce((sum, item) => sum + (Number(item.qty) * Number(item.price)), 0);
  const tax = subtotal * 0.07; // VAT 7%
  const total = subtotal + tax;

  // --- Styles ---
  const inputClassName = "mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm transition-shadow";
  const labelClassName = "block text-sm font-medium text-slate-700";
  const sectionHeaderClass = "text-base font-semibold text-slate-800 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100";

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row font-sans text-slate-900">
      
      {/* ================= LEFT COLUMN: INPUT FORM ================= */}
      <div className="w-full lg:w-[45%] xl:w-[40%] bg-white border-r border-slate-200 flex flex-col h-screen overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 bg-white z-20 px-6 py-4 border-b border-slate-100 flex items-center gap-3 shadow-sm">
            <Link href="/templmain/mainall" className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors"><ChevronLeft size={20} /></Link>
            <h1 className="text-lg font-bold text-slate-800">สร้างใบแจ้งหนี้</h1>
        </div>

        <div className="p-6 space-y-10 flex-1">
            
            {/* 1. ข้อมูลเอกสาร (Invoice Details) */}
            <section>
                <h2 className={sectionHeaderClass}><FileText size={18} className="text-blue-600" /> ข้อมูลเอกสาร (Document Info)</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div><label className={labelClassName}>เลขที่เอกสาร</label><input type="text" name="invoiceNumber" value={formData.invoiceNumber} onChange={handleChange} className={inputClassName} /></div>
                    <div><label className={labelClassName}>วันที่ออกเอกสาร</label><input type="date" name="issueDate" value={formData.issueDate} onChange={handleChange} className={inputClassName} /></div>
                    <div><label className={labelClassName}>วันครบกำหนด</label><input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} className={inputClassName} /></div>
                </div>
            </section>

            {/* 2. ข้อมูลลูกค้า (Client) */}
            <section>
                <h2 className={sectionHeaderClass}><User size={18} className="text-blue-600" /> ข้อมูลลูกค้า</h2>
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg flex items-center justify-between mb-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white border border-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">KB</div>
                        <div><h3 className="font-medium text-slate-900">{formData.clientName}</h3><p className="text-sm text-slate-500">{formData.clientEmail}</p></div>
                    </div>
                </div>
            </section>

            {/* 3. รายละเอียดที่อยู่ (Billing) */}
            <section>
                <h2 className={sectionHeaderClass}><Building2 size={18} className="text-blue-600" /> รายละเอียดการออกบิล</h2>
                <div className="space-y-4">
                    <div><label className={labelClassName}>ชื่อบริษัท / ผู้เสียภาษี</label><input type="text" name="companyName" value={formData.companyName} onChange={handleChange} className={inputClassName} /></div>
                    <div><label className={labelClassName}>ที่อยู่</label><input type="text" name="address" value={formData.address} onChange={handleChange} className={inputClassName} /></div>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className={labelClassName}>เมือง / เขต</label><input type="text" name="city" value={formData.city} onChange={handleChange} className={inputClassName} /></div>
                        <div><label className={labelClassName}>จังหวัด</label><input type="text" name="state" value={formData.state} onChange={handleChange} className={inputClassName} /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className={labelClassName}>รหัสไปรษณีย์</label><input type="text" name="zip" value={formData.zip} onChange={handleChange} className={inputClassName} /></div>
                        <div><label className={labelClassName}>ประเทศ</label>
                            <select name="country" value={formData.country} onChange={handleChange} className={inputClassName}>
                                <option value="United States">United States</option>
                                <option value="Thailand">Thailand</option>
                            </select>
                        </div>
                    </div>
                    <div><label className={labelClassName}>เลขผู้เสียภาษี (Tax ID)</label><input type="text" name="taxId" value={formData.taxId} onChange={handleChange} className={inputClassName} /></div>
                </div>
            </section>

            {/* 4. รายการสินค้า (Line Items) */}
            <section>
                <h2 className={sectionHeaderClass}><CreditCard size={18} className="text-blue-600" /> รายการสินค้า (Items)</h2>
                <div className="space-y-3">
                    {formData.items.map((item, index) => (
                        <div key={item.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 relative group">
                            <div className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-300 cursor-move"><GripVertical size={16}/></div>
                            <div className="pl-6 space-y-3">
                                <div>
                                    <label className="text-xs font-medium text-slate-500">รายละเอียด</label>
                                    <input 
                                        type="text" 
                                        value={item.description} 
                                        onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                                        className="block w-full border-slate-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500" 
                                        placeholder="ชื่อสินค้าหรือบริการ..."
                                    />
                                </div>
                                <div className="flex gap-3">
                                    <div className="w-24">
                                        <label className="text-xs font-medium text-slate-500">จำนวน</label>
                                        <input 
                                            type="number" 
                                            value={item.qty} 
                                            onChange={(e) => handleItemChange(item.id, 'qty', Number(e.target.value))}
                                            className="block w-full border-slate-300 rounded text-sm text-right focus:ring-blue-500 focus:border-blue-500" 
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="text-xs font-medium text-slate-500">ราคาต่อหน่วย</label>
                                        <input 
                                            type="number" 
                                            value={item.price} 
                                            onChange={(e) => handleItemChange(item.id, 'price', Number(e.target.value))}
                                            className="block w-full border-slate-300 rounded text-sm text-right focus:ring-blue-500 focus:border-blue-500" 
                                        />
                                    </div>
                                </div>
                            </div>
                            {/* Delete Button */}
                            <button onClick={() => removeItem(item.id)} className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors">
                                <Trash2 size={14}/>
                            </button>
                        </div>
                    ))}
                    
                    <button onClick={addItem} className="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all text-sm font-medium flex items-center justify-center gap-2">
                        <Plus size={16}/> เพิ่มรายการ
                    </button>
                </div>
            </section>
        </div>

        {/* Action Bar */}
        <div className="sticky bottom-0 bg-white p-6 border-t border-slate-200 shadow-lg">
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg font-medium transition-colors shadow-sm">
                บันทึกและสร้างเอกสาร
            </button>
        </div>
      </div>

      {/* ================= RIGHT COLUMN: LIVE PREVIEW ================= */}
      {/* ================= RIGHT COLUMN: LIVE PREVIEW (แก้ไขแล้ว) ================= */}
      {/* 1. Wrapper นอกสุด: จัดการ Background และ Scrollbar */}
      <div className="hidden lg:block flex-1 bg-slate-200/50 h-screen overflow-y-auto relative">
        
        {/* 2. Wrapper ชั้นใน: จัดการจัดกึ่งกลาง (Center) และ Padding รอบด้าน */}
        <div className="min-h-full w-full flex flex-col items-center justify-start p-12">
            
            {/* 3. ตัวกระดาษ A4 */}
            <div className="bg-white shadow-2xl rounded-sm w-full max-w-[800px] min-h-[1000px] p-10 text-slate-800 text-sm animate-in zoom-in-95 duration-300 ring-1 ring-slate-900/5">
                
                {/* Invoice Header */}
                <div className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-900 rounded flex items-center justify-center text-white font-bold text-lg">A</div>
                        <span className="font-bold text-xl tracking-tight">Ace Studio</span>
                    </div>
                    <div className="text-right flex gap-8">
                        <div><p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Invoice No.</p><p className="font-mono font-bold text-lg">{formData.invoiceNumber}</p></div>
                        <div><p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Issued</p><p className="font-medium">{formData.issueDate}</p></div>
                        <div><p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Due Date</p><p className="font-medium">{formData.dueDate}</p></div>
                    </div>
                </div>

                {/* Addresses */}
                <div className="grid grid-cols-2 gap-12 mb-12">
                    <div>
                        <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-4 flex items-center gap-2"><MapPin size={12}/> From</h3>
                        <div className="space-y-1">
                            <h4 className="font-bold text-base">Ace Studio</h4>
                            <p className="text-slate-600">Atatürk Mh., Turkey</p>
                            <p className="text-slate-500 mt-2 text-xs">Tax ID: 93401RS</p>
                        </div>
                    </div>
                    <div className="bg-blue-50/30 -m-4 p-4 rounded-lg border border-blue-100/50">
                        <h3 className="text-slate-400 text-xs uppercase tracking-wider mb-4 flex items-center gap-2"><MapPin size={12}/> Bill To</h3>
                        <div className="space-y-1">
                            <h4 className="font-bold text-base text-blue-900">{formData.companyName || '...'}</h4>
                            <p className="text-slate-600">{formData.address || '...'}</p>
                            <p className="text-slate-600">{formData.city} {formData.state} {formData.zip}</p>
                            <p className="text-slate-600">{formData.country}</p>
                            <p className="text-slate-500 mt-2 text-xs">Tax ID: {formData.taxId}</p>
                        </div>
                    </div>
                </div>

                {/* Items Table */}
                <div className="mb-8">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider">
                                <th className="py-3 font-medium">Description</th>
                                <th className="py-3 font-medium text-center w-20">QTY</th>
                                <th className="py-3 font-medium text-right w-32">Price</th>
                                <th className="py-3 font-medium text-right w-32">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-700 divide-y divide-slate-100">
                            {formData.items.map((item) => (
                                <tr key={item.id}>
                                    <td className="py-4 font-medium">{item.description || <span className="text-slate-300 italic">ระบุรายการ...</span>}</td>
                                    <td className="py-4 text-center">{item.qty}</td>
                                    <td className="py-4 text-right">{item.price.toLocaleString()}</td>
                                    <td className="py-4 text-right font-semibold">{(item.qty * item.price).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {formData.items.length === 0 && (
                        <div className="py-8 text-center text-slate-400 text-sm italic bg-slate-50 mt-2 rounded">ไม่มีรายการสินค้า</div>
                    )}
                </div>

                {/* Totals */}
                <div className="flex justify-end mb-16">
                    <div className="w-64 space-y-3">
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
                    <div>
                        <h5 className="font-medium text-slate-900 mb-2 text-xs uppercase tracking-wide">Payment Info</h5>
                        <p className="text-xs text-slate-500">Bank Transfer / PromptPay</p>
                    </div>
                    <div>
                        <h5 className="font-medium text-slate-900 mb-2 text-xs uppercase tracking-wide">Note</h5>
                        <p className="text-xs text-slate-500">ขอบคุณที่ใช้บริการ (Thank you for your business)</p>
                    </div>
                </div>

            </div>
        </div>
      </div>

        </div>
    
  );
}