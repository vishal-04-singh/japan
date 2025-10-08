"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface VintageTemplateProps {
  invoice: Invoice
  language: Language
}

export function VintageTemplate({ invoice, language }: VintageTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-6 bg-white text-black" style={{ fontFamily: 'serif' }}>
      {/* Decorative Header */}
      <div className="text-center ">
        <div className="border-t-4 border-b-4 border-black py-4 " style={{ 
          borderStyle: 'double',
          borderTopWidth: '6px',
          borderBottomWidth: '6px'
        }}>
          <h1 className="text-4xl font-bold mb-4" style={{ letterSpacing: '0.2em' }}>
            ◆ 請求書 ◆
          </h1>
          <div className="flex justify-center items-center space-x-4 text-sm">
            <span>━━━</span>
            <span className="font-bold">番号: {invoice.invoiceNumber}</span>
            <span>━━━</span>
          </div>
        </div>
        <p className="text-sm font-bold tracking-wide mb-2">♦ 発行日: {invoice.date} ♦</p>
      </div>

      {/* Company Header with decorative elements */}
      <div className="text-center mb-1 border-2 border-black p-6">
        <h2 className="text-2xl font-bold mb-2">{invoice.store.companyName}</h2>

          <p className="text-sm mb-2">{invoice.store.address}</p>
          <p className="text-sm">電話: {invoice.store.phone}</p>
   
      </div>

      {/* Customer Info with vintage styling */}
      
        <div className="border-2 border-black p-4">
          <h3 className="text-lg font-bold mb-3 underline decoration-double">
            ☞ 請求先
          </h3>
          <div className="ml-4 text-base space-y-1">
            <p className="font-bold text-lg">{invoice.customer.name}</p>
            <p>{invoice.customer.address}</p>
            <p>電話: {invoice.customer.phone}</p>
            <p>メール: {invoice.customer.email}</p>
          </div>
        </div>
      

      {/* Items Table with vintage styling */}
      <div className="mb-6">
        <h3 className="text-lg font-bold mb-2 text-center">
          ═══════ 商品一覧 ═══════
        </h3>
        <table className="w-full border-4 border-black" style={{ borderStyle: 'double' }}>
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4 text-left font-bold border-r-2 border-black">商品名</th>
              <th className="p-4 text-center font-bold border-r-2 border-black w-20">数量</th>
              <th className="p-4 text-right font-bold border-r-2 border-black w-32">単価</th>
              <th className="p-4 text-right font-bold w-32">金額</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={index} className="border-b-2 border-black even:bg-gray-50">
                <td className="p-3 border-r border-black">{item.name}</td>
                <td className="p-3 text-center border-r border-black">{item.quantity}</td>
                <td className="p-3 text-right border-r border-black">¥{item.price.toLocaleString()}</td>
                <td className="p-3 text-right font-bold">¥{(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total Section with decorative frame */}
      <div className="flex justify-end mb-6">
        <div className="border-4 border-black p-6 w-96" style={{ borderStyle: 'double' }}>
          <h3 className="text-center font-bold mb-4 text-lg underline decoration-double">
            ♦ 合計 ♦
          </h3>
          <div className="space-y-3 text-base">
            <div className="flex justify-between border-b border-black pb-1">
              <span className="font-semibold">小計:</span>
              <span>¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b border-black pb-1">
              <span className="font-semibold">消費税:</span>
              <span>¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-bold text-xl border-t-2 border-black pt-3" style={{ borderStyle: 'double' }}>
              <span>合計金額:</span>
              <span>¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Footer */}
      <div className="text-center border-t-4 border-b-4 border-black py-4" style={{ borderStyle: 'double' }}>
        <p className="text-sm font-bold tracking-widest">
          ◆ ◇ ◆ いつもご愛顧いただきありがとうございます ◆ ◇ ◆
        </p>
        <p className="text-xs mt-2 italic">返品・交換の際は、必ず店舗スタッフによる商品検査が必要です</p>
      </div>
    </div>
  )
}