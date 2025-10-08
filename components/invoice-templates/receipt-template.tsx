"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface ReceiptTemplateProps {
  invoice: Invoice
  language: Language
}

export function ReceiptTemplate({ invoice, language }: ReceiptTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-6 bg-white text-black font-mono text-sm">
      {/* Receipt Header */}
      <div className="text-center mb-6 border-b-2 border-dashed border-gray-800 pb-4">
        <h1 className="text-2xl font-bold mb-2 tracking-wider">
          【 請求書 】
        </h1>
        <div className="text-xs space-y-1">
          <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
          <p className="font-bold">NO: {invoice.invoiceNumber}</p>
          <p>発行日 / Date: {invoice.date}</p>
          <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
        </div>
      </div>

      {/* Company Info - Receipt Style */}
      <div className="mb-6 bg-gray-100 p-4 border-l-4 border-gray-800">
        <h2 className="text-lg font-bold mb-2">発行元 / FROM</h2>
        <div className="space-y-1 text-sm">
          <p className="font-bold">[会社名] {invoice.store.companyName}</p>
          <p>[住所] {invoice.store.address}</p>
          <p>[電話] {invoice.store.phone}</p>
        </div>
      </div>

      {/* Customer Info - Receipt Style */}
      <div className="mb-6 bg-gray-100 p-4 border-l-4 border-gray-800">
        <h2 className="text-lg font-bold mb-2">請求先 / TO</h2>
        <div className="space-y-1 text-sm">
          <p className="font-bold">[顧客名] {invoice.customer.name}</p>
          <p>[住所] {invoice.customer.address}</p>
          <p>[電話] {invoice.customer.phone}</p>
          <p>[メール] {invoice.customer.email}</p>
        </div>
      </div>

      {/* Items - Receipt Style */}
      <div className="mb-6">
        <div className="bg-gray-800 text-white p-2 text-center font-bold">
          商品明細 / ITEMS DETAIL
        </div>
        <div className="border-2 border-gray-800">
          {/* Header */}
          <div className="bg-gray-200 p-2 text-xs font-bold grid grid-cols-12 border-b border-gray-800">
            <div className="col-span-6">商品名 / Item</div>
            <div className="col-span-2 text-center">数量 / Qty</div>
            <div className="col-span-2 text-right">単価 / Price</div>
            <div className="col-span-2 text-right">小計 / Amount</div>
          </div>
          
          {/* Items */}
          {invoice.items.map((item, index) => (
            <div key={index} className="p-2 text-xs grid grid-cols-12 border-b border-gray-300 even:bg-gray-50">
              <div className="col-span-6 font-mono">{item.name}</div>
              <div className="col-span-2 text-center font-bold">{item.quantity}</div>
              <div className="col-span-2 text-right">¥{item.price.toLocaleString()}</div>
              <div className="col-span-2 text-right font-bold">¥{(item.price * item.quantity).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Totals - Receipt Style */}
      <div className="mb-6">
        <div className="border-2 border-gray-800 bg-gray-100">
          <div className="p-3 space-y-2">
            <div className="flex justify-between text-sm border-b border-gray-400 pb-1">
              <span>小計 / Subtotal:</span>
              <span className="font-mono">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm border-b border-gray-400 pb-1">
              <span>消費税 / Tax (10%):</span>
              <span className="font-mono">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t-2 border-gray-800 pt-2">
              <span>合計金額 / TOTAL:</span>
              <span className="font-mono bg-gray-800 text-white px-2 py-1">¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Receipt Footer */}
      <div className="text-center border-t-2 border-dashed border-gray-800 pt-4">
        <div className="text-xs space-y-2">
          <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
          <p className="font-bold">領収書として保管してください</p>
          <p>Please keep this Invoice for your records</p>
          <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>
          <div className="mt-4 space-y-1">
            <p className="text-xs">返品・交換は購入日から7日以内にお願いします</p>
            <p className="text-xs">Returns & exchanges within 7 days of purchase</p>
          </div>
        </div>
      </div>
    </div>
  )
}