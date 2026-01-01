"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  UploadCloud,
  FileText,
  ChevronLeft,
  CheckCircle2,
  Loader2,
  FileInput,
  Wand2,
  Check,
  User,
  Building2,
  CreditCard,
  Plus,
  Trash2,
  Eye,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// --- CONFIG ---
// 👇 ใส่ URL ของ ngrok (โดเมนถาวรจาก Dashboard) แค่ "ครั้งเดียว"
// ตัวอย่าง: const API_URL = "https://ssw-ocr.ngrok-free.app";
const API_URL = "";

// --- Types ---
type UploadState = "idle" | "preview" | "processing" | "completed";

type ItemRow = {
  id: number;
  desc: string;
  qty: number;
  price: number;
};

type FormState = {
  invoiceNo: string;
  issueDate: string;
  dueDate: string;
  clientName: string;
  email: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  taxId: string;
  items: ItemRow[];
};

export default function UploadTemplatePage() {
  const router = useRouter();

  // --- States ---
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [viewMode, setViewMode] = useState<"preview" | "original">("preview");
  const [isApiLoading, setIsApiLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [rawExtractedJson, setRawExtractedJson] = useState<any>(null);

  // ฟอร์มหลักที่จะเอาไปใช้ต่อ
  const [formData, setFormData] = useState<FormState>({
    invoiceNo: "",
    issueDate: "",
    dueDate: "",
    clientName: "",
    email: "",
    company: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "Thailand",
    taxId: "",
    items: [{ id: 1, desc: "", qty: 0, price: 0 }],
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Step Logic ---
  const currentStep = useMemo(() => {
    switch (uploadState) {
      case "idle":
        return 1;
      case "preview":
        return 2;
      case "processing":
      case "completed":
        return 3;
      default:
        return 1;
    }
  }, [uploadState]);

  // Preview URL for original file
  const previewUrl = useMemo(() => {
    if (!file) return null;
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // --- Handlers ---
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (
    id: number,
    field: keyof ItemRow,
    value: string | number
  ) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addItem = () => {
    setFormData((prev) => {
      const newId =
        prev.items.length > 0
          ? Math.max(...prev.items.map((i) => i.id)) + 1
          : 1;
      return {
        ...prev,
        items: [...prev.items, { id: newId, desc: "", qty: 1, price: 0 }],
      };
    });
  };

  const removeItem = (id: number) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((i) => i.id !== id),
    }));
  };

  const handleFile = (selectedFile: File) => {
    setFile(selectedFile);
    setUploadState("preview");
    setErrorMsg(null);
    setRawExtractedJson(null);
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    if (e.type === "dragleave") setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const openFilePicker = () => fileInputRef.current?.click();

  const clearAll = () => {
    setFile(null);
    setUploadState("idle");
    setErrorMsg(null);
    setRawExtractedJson(null);
    setFormData({
      invoiceNo: "",
      issueDate: "",
      dueDate: "",
      clientName: "",
      email: "",
      company: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "Thailand",
      taxId: "",
      items: [{ id: 1, desc: "", qty: 0, price: 0 }],
    });
  };

  // --- Calculations ---
  const subtotal = formData.items.reduce(
    (sum, item) => sum + Number(item.qty || 0) * Number(item.price || 0),
    0
  );
  const tax = subtotal * 0.07;
  const total = subtotal + tax;

  // --- CORE: Connect to Colab OCR API ---
  const startOCRProcess = async () => {
    if (!file) {
      alert("กรุณาเลือกไฟล์ก่อน");
      return;
    }

    if (!API_URL || API_URL.includes("your-fixed-domain")) {
      alert(
        "กรุณาแก้ค่าคงที่ API_URL ด้านบนไฟล์ uploadocr.tsx ให้เป็น URL ngrok จริงก่อนครับ"
      );
      return;
    }

    setUploadState("processing");
    setIsApiLoading(true);
    setErrorMsg(null);

    try {
      const fd = new FormData();
      fd.append("file", file);

      const cleanUrl = API_URL.replace(/\/+$/, "");

      const res = await fetch(`${cleanUrl}/extract`, {
        method: "POST",
        headers: {
          "x-api-key": "dev-secret-key",
        },
        body: fd,
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `HTTP ${res.status}`);
      }

      const data = await res.json();
      console.log("OCR /extract result:", data);
      setRawExtractedJson(data);

      const extracted = data?.extracted ?? {};
      // รองรับทั้งกรณี { document, items } และกรณี flat
      const doc = extracted.document ?? extracted;
      const itemsFromApi: any[] = Array.isArray(extracted.items)
        ? extracted.items
        : [];

      // map ลง formData แบบระวัง null/undefined
      setFormData((prev) => ({
        ...prev,
        invoiceNo: doc.invoice_no ?? prev.invoiceNo ?? "",
        issueDate: doc.date ?? prev.issueDate ?? "",
        dueDate: prev.dueDate ?? "",
        clientName: doc.buyer_name ?? prev.clientName ?? "",
        email: prev.email ?? "",
        company: doc.buyer_name ?? doc.seller_name ?? prev.company ?? "",
        address:
          doc.buyer_address ??
          doc.seller_address ??
          prev.address ??
          "",
        city: prev.city ?? "",
        state: prev.state ?? "",
        zip: prev.zip ?? "",
        country: prev.country || "Thailand",
        taxId: doc.buyer_tax_id ?? doc.seller_tax_id ?? prev.taxId ?? "",
        items:
          itemsFromApi.length > 0
            ? itemsFromApi.map((item, idx) => ({
                id: idx + 1,
                desc: item.description ?? "",
                qty: Number(item.qty ?? 1),
                price: Number(item.unit_price ?? 0),
              }))
            : prev.items,
      }));

      setUploadState("completed");
    } catch (err: any) {
      console.error("OCR Failed:", err);
      setErrorMsg(err?.message || "เกิดข้อผิดพลาดระหว่างเรียก OCR API");
      setUploadState("preview");
    } finally {
      setIsApiLoading(false);
    }
  };

  // --- Styles ---
  const inputClass =
    "mt-1 block w-full border border-slate-300 rounded-md shadow-sm py-2 px-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition-all";
  const labelClass = "block text-sm font-medium text-slate-700";
  const sectionTitleClass =
    "text-base font-semibold text-slate-800 mb-4 flex items-center gap-2 pb-2 border-b border-slate-100";

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <Link
            href="/templmain/mainall"
            className="p-2 -ml-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ChevronLeft size={24} />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-800">
              สร้างเทมเพลตใหม่ (OCR Import)
            </h1>
            <p className="text-xs text-slate-500">
              แปลงไฟล์เอกสารรูปภาพหรือ PDF ให้เป็นแบบฟอร์ม
            </p>
            <p className="text-[10px] text-slate-400 mt-1">
              ใช้ API: {API_URL || "ยังไม่ได้ตั้งค่า API_URL"}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-green-700">
            API Connected
          </span>
        </div>
      </header>

      {/* Step Indicator */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 z-10">
        <div className="max-w-3xl mx-auto relative flex justify-between items-start">
          <div className="absolute top-4 left-0 w-full h-1 bg-slate-100 -z-10 -translate-y-1/2 rounded-full" />
          <div
            className="absolute top-4 left-0 h-1 bg-blue-600 -z-10 -translate-y-1/2 rounded-full transition-all duration-500 ease-in-out"
            style={{
              width:
                currentStep === 1 ? "0%" : currentStep === 2 ? "50%" : "100%",
            }}
          />
          <StepItem
            stepNumber={1}
            currentStep={currentStep}
            label="อัปโหลดไฟล์"
            icon={<UploadCloud size={16} />}
          />
          <StepItem
            stepNumber={2}
            currentStep={currentStep}
            label="ตรวจสอบข้อมูล"
            icon={<FileInput size={16} />}
          />
          <StepItem
            stepNumber={3}
            currentStep={currentStep}
            label="บันทึกเทมเพลต"
            icon={<Wand2 size={16} />}
          />
        </div>
      </div>

      <main
        className={`flex-1 flex flex-col ${
          uploadState === "idle" ? "items-center justify-center p-6" : ""
        } w-full mx-auto`}
      >
        {/* --- STATE 1: IDLE --- */}
        {uploadState === "idle" && (
          <div className="w-full max-w-2xl animate-in fade-in zoom-in duration-300 mt-10">
            <div
              className={`relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer ${
                dragActive
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={openFilePicker}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
              />
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
                <UploadCloud size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                อัปโหลด PDF หรือถ่ายรูปเอกสาร
              </h3>
              <p className="text-slate-500 mb-8">
                ลากไฟล์มาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์
              </p>
              <button className="bg-white border border-slate-300 text-slate-700 px-6 py-2.5 rounded-md font-medium shadow-sm">
                เลือกไฟล์จากเครื่อง
              </button>
            </div>
          </div>
        )}

        {/* --- STATE 2: PREVIEW & VERIFICATION --- */}
        {uploadState === "preview" && file && (
          <div className="flex flex-col lg:flex-row h-[calc(100vh-140px)] animate-in fade-in duration-500">
            {/* LEFT FORM */}
            <div className="w-full lg:w-1/2 overflow-y-auto bg-white border-r border-slate-200">
              <div className="p-8 max-w-xl mx-auto space-y-10">
                {errorMsg && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
                    {errorMsg}
                  </div>
                )}

                <div className="bg-blue-50 p-4 rounded border border-blue-200 text-sm text-blue-800 mb-4">
                  💡 <strong>ขั้นตอนถัดไป:</strong> คลิก{" "}
                  <span className="font-semibold">OCR Scan &amp; Fill</span>{" "}
                  เพื่อส่งภาพไปยัง AI และกรอกข้อมูลอัตโนมัติ
                </div>

                {/* Document Info */}
                <section>
                  <h2 className={sectionTitleClass}>
                    <FileText size={18} className="text-blue-600" />
                    ข้อมูลเอกสาร (Document Info)
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>เลขที่เอกสาร</label>
                      <input
                        type="text"
                        name="invoiceNo"
                        value={formData.invoiceNo}
                        onChange={handleInputChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>วันที่ออกเอกสาร</label>
                      <input
                        type="text"
                        placeholder="YYYY-MM-DD"
                        name="issueDate"
                        value={formData.issueDate}
                        onChange={handleInputChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>วันครบกำหนด</label>
                      <input
                        type="date"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleInputChange}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                {/* Client */}
                <section>
                  <h2 className={sectionTitleClass}>
                    <User size={18} className="text-blue-600" />
                    ข้อมูลลูกค้า (Client)
                  </h2>
                  <div>
                    <label className={labelClass}>
                      ชื่อลูกค้า / บริษัท (Buyer)
                    </label>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleInputChange}
                      className={inputClass}
                    />
                  </div>
                  <div className="mt-4">
                    <label className={labelClass}>อีเมลลูกค้า</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={inputClass}
                    />
                  </div>
                </section>

                {/* Address */}
                <section>
                  <h2 className={sectionTitleClass}>
                    <Building2 size={18} className="text-blue-600" />
                    รายละเอียดที่อยู่ (Address)
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className={labelClass}>ที่อยู่</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>เลขผู้เสียภาษี</label>
                      <input
                        type="text"
                        name="taxId"
                        value={formData.taxId}
                        onChange={handleInputChange}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                {/* Items */}
                <section>
                  <h2 className={sectionTitleClass}>
                    <CreditCard size={18} className="text-blue-600" />
                    รายการสินค้า (Items)
                  </h2>
                  <div className="space-y-3">
                    {formData.items.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 border border-slate-200 rounded-lg bg-slate-50/30 relative group"
                      >
                        <div className="space-y-3">
                          <div>
                            <label className="text-xs font-medium text-slate-500">
                              รายละเอียด
                            </label>
                            <input
                              type="text"
                              value={item.desc}
                              onChange={(e) =>
                                handleItemChange(
                                  item.id,
                                  "desc",
                                  e.target.value
                                )
                              }
                              className="block w-full border-slate-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500 mt-1"
                            />
                          </div>
                          <div className="flex gap-3">
                            <div className="w-24">
                              <label className="text-xs font-medium text-slate-500">
                                จำนวน
                              </label>
                              <input
                                type="number"
                                value={item.qty}
                                onChange={(e) =>
                                  handleItemChange(
                                    item.id,
                                    "qty",
                                    Number(e.target.value)
                                  )
                                }
                                className="block w-full border-slate-300 rounded text-sm text-right mt-1"
                              />
                            </div>
                            <div className="flex-1">
                              <label className="text-xs font-medium text-slate-500">
                                ราคา/หน่วย
                              </label>
                              <input
                                type="number"
                                value={item.price}
                                onChange={(e) =>
                                  handleItemChange(
                                    item.id,
                                    "price",
                                    Number(e.target.value)
                                  )
                                }
                                className="block w-full border-slate-300 rounded text-sm text-right mt-1"
                              />
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={addItem}
                      className="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all text-sm font-medium flex items-center justify-center gap-2"
                    >
                      <Plus size={16} /> เพิ่มรายการ
                    </button>
                  </div>
                </section>

                {/* Action bar */}
                <div className="sticky bottom-0 bg-white py-4 border-t border-slate-100 flex gap-3 mt-8">
                  <button
                    type="button"
                    onClick={startOCRProcess}
                    disabled={isApiLoading}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3 rounded-lg font-medium shadow-sm transition-all flex justify-center items-center gap-2"
                  >
                    {isApiLoading ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Wand2 size={18} />
                    )}
                    OCR Scan &amp; Fill
                  </button>

                  <button
                    type="button"
                    onClick={clearAll}
                    className="px-4 py-3 rounded-lg font-medium shadow-sm transition-all border bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                  >
                    ล้างทั้งหมด
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT: PREVIEW */}
            <div className="hidden lg:block w-1/2 bg-slate-100/80 border-l border-slate-200 relative overflow-y-auto p-8">
              <div className="absolute top-6 right-6 z-10 flex bg-white rounded-lg shadow-sm border border-slate-200 p-1">
                <button
                  onClick={() => setViewMode("preview")}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-2 ${
                    viewMode === "preview"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <FileText size={14} /> ตัวอย่าง
                </button>
                <button
                  onClick={() => setViewMode("original")}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-2 ${
                    viewMode === "original"
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <Eye size={14} /> ต้นฉบับ
                </button>
              </div>

              {viewMode === "original" ? (
                <div className="w-full h-full flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl ?? ""}
                    alt="Original"
                    className="max-w-full shadow-lg rounded border border-slate-300 bg-white"
                  />
                </div>
              ) : (
                <div className="w-full max-w-[650px] mx-auto bg-white shadow-xl rounded-sm min-h-[800px] p-10 text-slate-800 text-sm animate-in zoom-in-95 duration-300">
                  <div className="flex justify-between items-start mb-10 border-b border-slate-100 pb-8">
                    <div>
                      <span className="font-bold text-lg text-slate-800">
                        {formData.company || "Seller Name"}
                      </span>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <MapPin size={12} />
                        {formData.address || "Seller address ..."}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-lg text-slate-900">
                        {formData.invoiceNo || "INV-XXXX"}
                      </p>
                      <p className="text-slate-500">{formData.issueDate}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase mb-1">
                      Bill To
                    </h3>
                    <p className="font-semibold text-slate-900">
                      {formData.clientName || "Client name"}
                    </p>
                    <p className="text-xs text-slate-500">
                      Tax ID: {formData.taxId || "-"}
                    </p>
                  </div>

                  <table className="w-full text-left mb-8 text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="py-2">Item</th>
                        <th className="py-2 text-right">Qty</th>
                        <th className="py-2 text-right">Price</th>
                        <th className="py-2 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {formData.items.map((i) => (
                        <tr key={i.id} className="border-b last:border-b-0">
                          <td className="py-2">{i.desc || "-"}</td>
                          <td className="py-2 text-right">{i.qty}</td>
                          <td className="py-2 text-right">
                            {i.price.toLocaleString()}
                          </td>
                          <td className="py-2 text-right">
                            {(i.qty * i.price).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Subtotal</span>
                      <span className="font-medium">
                        {subtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">VAT 7%</span>
                      <span className="font-medium">
                        {tax.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-bold mt-2">
                      <span>Total</span>
                      <span>{total.toLocaleString()}</span>
                    </div>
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
              <>
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-75"></div>
                  <div className="bg-white p-4 rounded-full shadow-lg border border-blue-100 relative">
                    <Loader2
                      size={48}
                      className="text-blue-600 animate-spin"
                    />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  กำลังวิเคราะห์ข้อมูลกับ Gemini AI...
                </h2>
                <p className="text-slate-500 text-sm">
                  กรุณารอสักครู่ (อาจใช้เวลา 10–20 วินาที)
                </p>
              </>
            ) : (
              <div className="flex flex-col items-center animate-in zoom-in">
                <CheckCircle2 size={64} className="text-green-500 mb-4" />
                <h2 className="text-2xl font-bold text-slate-800">
                  เสร็จสมบูรณ์!
                </h2>
                <p className="text-slate-500 mb-6">
                  ดึงข้อมูลเรียบร้อยแล้ว กรุณาตรวจสอบความถูกต้อง
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setUploadState("preview")}
                    className="bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800"
                  >
                    ตรวจสอบและแก้ไข
                  </button>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="px-6 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  >
                    เริ่มใหม่
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

function StepItem({
  stepNumber,
  currentStep,
  label,
  icon,
}: {
  stepNumber: number;
  currentStep: number;
  label: string;
  icon: React.ReactNode;
}) {
  const isCompleted = currentStep > stepNumber;
  const isActive = currentStep === stepNumber;
  return (
    <div className="relative flex flex-col items-center z-10">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
          isActive
            ? "bg-white border-blue-600 text-blue-600 shadow-md scale-110"
            : isCompleted
            ? "bg-blue-600 border-blue-600 text-white"
            : "bg-white border-slate-200 text-slate-300"
        }`}
      >
        {isCompleted ? <Check size={14} /> : icon}
      </div>
      <span
        className={`mt-2 text-xs font-medium ${
          isActive
            ? "text-blue-700"
            : isCompleted
            ? "text-blue-600"
            : "text-slate-400"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
