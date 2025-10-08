"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface StrictTemplateProps {
  invoice: Invoice
  language: Language
}

export function StrictTemplate({ invoice, language }: StrictTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-8 bg-white text-black font-mono">
      {/* Header with solid lines */}
      <div className="border-4 border-black p-4 mb-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4 tracking-widest">請求書</h1>
          <div className="border-t-2 border-black my-2"></div>
          <p className="text-lg font-bold mb-4">番号: {invoice.invoiceNumber}</p>
          <p className="text-sm">日付: {invoice.date}</p>
        </div>
      </div>

      {/* Company and Customer Info in Boxes */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Company Box */}
        <div className="border-2 border-black p-4">
          <h2 className="text-sm font-bold mb-3 underline">請求元</h2>
          <div className="text-sm space-y-1">
            <p className="font-bold">{invoice.store.companyName}</p>
            <p>{invoice.store.address}</p>
            <p>電話: {invoice.store.phone}</p>
          </div>
        </div>

        {/* Customer Box */}
        <div className="border-2 border-black p-4">
          <h2 className="text-sm font-bold mb-3 underline">請求先</h2>
          <div className="text-sm space-y-1">
            <p className="font-bold">{invoice.customer.name}</p>
            <p>{invoice.customer.address}</p>
            <p>電話: {invoice.customer.phone}</p>
            <p>メール: {invoice.customer.email}</p>
          </div>
        </div>
      </div>

      {/* Items Table with thick borders */}
      <div className="border-4 border-black mb-6">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-black bg-gray-200">
              <th className="text-left p-3 font-bold text-xs border border-black">商品名</th>
              <th className="text-center p-3 font-bold text-xs border border-black">数量</th>
              <th className="text-right p-3 font-bold text-xs border border-black">単価</th>
              <th className="text-right p-3 font-bold text-xs border border-black">金額</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={index} className="border-b border-black">
                <td className="p-3 text-sm">{item.name}</td>
                <td className="p-3 text-center text-sm">{item.quantity}</td>
                <td className="p-3 text-right text-sm">¥{item.price.toLocaleString()}</td>
                <td className="p-3 text-right text-sm font-bold">¥{(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total Section with double borders */}
      <div className="flex justify-end">
        <div className="border-4 border-black p-4 w-80">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between border-b border-black pb-1">
              <span className="mb-1">小計:</span>
              <span className="mb-1">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b border-black pb-1">
              <span className="mb-1">消費税:</span>
              <span className="mb-1">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t-2 border-black pt-2">
              <span>合計:</span>
              <span>¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center border-t-2 border-black pt-4">
        <p className="text-xs font-bold tracking-widest">ご利用ありがとうございました</p>
      </div>
    </div>
  )
}