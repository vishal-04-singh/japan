"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface FormTemplateProps {
  invoice: Invoice
  language: Language
}

export function FormTemplate({ invoice, language }: FormTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-8 bg-white text-black">
      {/* Form Header */}
      <div className="text-center mb-8 border-2 border-gray-800 p-4">
        <h1 className="text-3xl font-bold mb-2">請求書</h1>
        <p className="text-lg">INVOICE FORM</p>
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div className="text-left">
            <span className="bg-gray-200 px-2 py-1 font-bold">請求書番号</span>
            <span className="ml-2 border-b border-gray-800 inline-block w-32 pb-1">{invoice.invoiceNumber}</span>
          </div>
          <div className="text-right">
            <span className="bg-gray-200 px-2 py-1 font-bold">発行日</span>
            <span className="ml-2 border-b border-gray-800 inline-block w-32 pb-1">{invoice.date}</span>
          </div>
        </div>
      </div>

      {/* Form Layout - Two Columns */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Left Column - Bill From */}
        <div className="border-2 border-gray-800">
          <div className="bg-gray-800 text-white p-3">
            <h2 className="font-bold text-lg">請求元 / FROM</h2>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1">会社名 / Company</label>
              <div className="border-b-2 border-gray-300 mt-1 pb-2 min-h-[24px]">
                <span className="font-bold">{invoice.store.companyName}</span>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1">住所 / Address</label>
              <div className="border-b-2 border-gray-300 mt-1 pb-2 min-h-[48px]">
                <span>{invoice.store.address}</span>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1">電話番号 / Phone</label>
              <div className="border-b-2 border-gray-300 mt-1 pb-2 min-h-[24px]">
                <span>{invoice.store.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Bill To */}
        <div className="border-2 border-gray-800">
          <div className="bg-gray-800 text-white p-3">
            <h2 className="font-bold text-lg">請求先 / TO</h2>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1">顧客名 / Customer</label>
              <div className="border-b-2 border-gray-300 mt-1 pb-2 min-h-[24px]">
                <span className="font-bold">{invoice.customer.name}</span>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1">住所 / Address</label>
              <div className="border-b-2 border-gray-300 mt-1 pb-2 min-h-[48px]">
                <span>{invoice.customer.address}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1">電話 / Phone</label>
                <div className="border-b-2 border-gray-300 mt-1 pb-2 min-h-[24px] text-sm">
                  <span>{invoice.customer.phone}</span>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1">メール / Email</label>
                <div className="border-b-2 border-gray-300 mt-1 pb-2 min-h-[24px] text-sm">
                  <span>{invoice.customer.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Items Table - Form Style */}
      <div className="mb-8 border-2 border-gray-800">
        <div className="bg-gray-800 text-white p-3">
          <h3 className="font-bold text-lg text-center">商品明細書 / ITEMIZED DETAILS</h3>
        </div>
        
        <table className="w-full">
          <thead>
            <tr className="bg-gray-200 border-b-2 border-gray-800">
              <th className="p-3 text-left border-r border-gray-400 font-bold">
                <div className="text-xs text-gray-600">Item No.</div>
                <div>商品名</div>
              </th>
              <th className="p-3 text-center border-r border-gray-400 w-20 font-bold">
                <div className="text-xs text-gray-600">Qty.</div>
                <div>数量</div>
              </th>
              <th className="p-3 text-right border-r border-gray-400 w-32 font-bold">
                <div className="text-xs text-gray-600">Unit Price</div>
                <div>単価</div>
              </th>
              <th className="p-3 text-right w-32 font-bold">
                <div className="text-xs text-gray-600">Amount</div>
                <div>金額</div>
              </th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={index} className="border-b border-gray-300 even:bg-gray-50">
                <td className="p-3 border-r border-gray-300">
                  <div className="text-xs text-gray-500 mb-1">#{String(index + 1).padStart(2, '0')}</div>
                  <div className="font-medium">{item.name}</div>
                </td>
                <td className="p-3 text-center border-r border-gray-300 font-bold text-lg">{item.quantity}</td>
                <td className="p-3 text-right border-r border-gray-300">¥{item.price.toLocaleString()}</td>
                <td className="p-3 text-right font-bold text-lg">¥{(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            ))}
            
            {/* Empty rows for form completion */}
            {Array.from({ length: Math.max(0, 5 - invoice.items.length) }, (_, i) => (
              <tr key={`empty-${i}`} className="border-b border-gray-300 even:bg-gray-50">
                <td className="p-3 border-r border-gray-300">
                  <div className="text-xs text-gray-500 mb-1">#{String(invoice.items.length + i + 1).padStart(2, '0')}</div>
                  <div className="h-6 border-b border-dashed border-gray-300"></div>
                </td>
                <td className="p-3 text-center border-r border-gray-300">
                  <div className="h-6 border-b border-dashed border-gray-300"></div>
                </td>
                <td className="p-3 text-right border-r border-gray-300">
                  <div className="h-6 border-b border-dashed border-gray-300"></div>
                </td>
                <td className="p-3 text-right">
                  <div className="h-6 border-b border-dashed border-gray-300"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals Section - Form Style */}
      <div className="flex justify-end mb-8">
        <div className="w-80 border-2 border-gray-800">
          <div className="bg-gray-800 text-white p-2 text-center font-bold">
            計算欄 / CALCULATION
          </div>
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-100 p-2 border border-gray-400 font-bold">小計 / Subtotal</div>
              <div className="p-2 border-b-2 border-gray-400 text-right font-mono">¥{invoice.subtotal.toLocaleString()}</div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-100 p-2 border border-gray-400 font-bold">消費税 / Tax (10%)</div>
              <div className="p-2 border-b-2 border-gray-400 text-right font-mono">¥{invoice.tax.toLocaleString()}</div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-lg">
              <div className="bg-gray-800 text-white p-3 font-bold text-center">合計金額<br/>TOTAL</div>
              <div className="p-3 border-2 border-gray-800 text-right font-bold font-mono bg-gray-100">¥{invoice.total.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Form Footer - Signature Section */}
      <div className="border-t-2 border-gray-800 pt-6">
        <div className="grid grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-gray-100 p-2 border border-gray-400 mb-4">
              <p className="font-bold text-sm">作成者 / Prepared by</p>
            </div>
            <div className="border-b-2 border-gray-800 h-12 mb-2"></div>
            <p className="text-xs text-gray-600">署名 / Signature</p>
          </div>
          <div className="text-center">
            <div className="bg-gray-100 p-2 border border-gray-400 mb-4">
              <p className="font-bold text-sm">承認者 / Approved by</p>
            </div>
            <div className="border-b-2 border-gray-800 h-12 mb-2"></div>
            <p className="text-xs text-gray-600">署名 / Signature</p>
          </div>
          <div className="text-center">
            <div className="bg-gray-100 p-2 border border-gray-400 mb-4">
              <p className="font-bold text-sm">受領者 / Received by</p>
            </div>
            <div className="border-b-2 border-gray-800 h-12 mb-2"></div>
            <p className="text-xs text-gray-600">署名・日付 / Signature & Date</p>
          </div>
        </div>
        
        <div className="text-center mt-6 p-2 bg-gray-100 border border-gray-400">
          <p className="text-xs font-bold">このフォームは記録として保管してください / Please keep this form for your records</p>
        </div>
      </div>
    </div>
  )
}