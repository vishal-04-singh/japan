"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface GridTemplateProps {
  invoice: Invoice
  language: Language
}

export function GridTemplate({ invoice, language }: GridTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-8 bg-white text-black">
      {/* Grid-based Header */}
      <div className="grid grid-cols-12 gap-1 mb-8">
        {/* Header cells */}
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="h-2 bg-gray-800"></div>
        ))}
        
        <div className="col-span-12 text-center py-4">
          <h1 className="text-3xl font-bold tracking-[0.3em]">請求書</h1>
        </div>
        
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="h-1 bg-gray-800"></div>
        ))}
      </div>

      {/* Invoice Details Grid */}
      <div className="grid grid-cols-12 gap-2 mb-8">
        <div className="col-span-3 bg-gray-800 text-white p-3">
          <p className="font-bold text-sm">請求書番号</p>
        </div>
        <div className="col-span-3 border-2 border-black p-3">
          <p className="font-bold">{invoice.invoiceNumber}</p>
        </div>
        
        <div className="col-span-3 bg-gray-800 text-white p-3">
          <p className="font-bold text-sm">発行日</p>
        </div>
        <div className="col-span-3 border-2 border-black p-3">
          <p className="font-bold">{invoice.date}</p>
        </div>
      </div>

      {/* Company and Customer Grid */}
      <div className="grid grid-cols-12 gap-2 mb-8">
        {/* Company Section */}
        <div className="col-span-6">
          <div className="bg-gray-800 text-white p-3 mb-2">
            <h2 className="font-bold text-sm">請求元</h2>
          </div>
          <div className="border-2 border-black p-4 h-40">
            <div className="text-sm space-y-1">
              <p className="font-bold text-lg">{invoice.store.companyName}</p>
              <p>{invoice.store.address}</p>
              <p>電話: {invoice.store.phone}</p>
            </div>
          </div>
        </div>

        {/* Customer Section */}
        <div className="col-span-6">
          <div className="bg-gray-800 text-white p-3 mb-2">
            <h2 className="font-bold text-sm">請求先</h2>
          </div>
          <div className="border-2 border-black p-4 h-40">
            <div className="text-sm space-y-1">
              <p className="font-bold text-lg">{invoice.customer.name}</p>
              <p>{invoice.customer.address}</p>
              <p>電話: {invoice.customer.phone}</p>
              <p>メール: {invoice.customer.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Items Grid Table */}
      <div className="mb-8">
        <div className="bg-gray-800 text-white p-3 mb-2">
          <h3 className="font-bold text-sm text-center">商品一覧</h3>
        </div>
        
        <div className="border-2 border-black">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-gray-100 border-b-2 border-black">
            <div className="col-span-6 p-3 border-r border-black">
              <p className="font-bold text-sm">商品名</p>
            </div>
            <div className="col-span-2 p-3 border-r border-black text-center">
              <p className="font-bold text-sm">数量</p>
            </div>
            <div className="col-span-2 p-3 border-r border-black text-right">
              <p className="font-bold text-sm">単価</p>
            </div>
            <div className="col-span-2 p-3 text-right">
              <p className="font-bold text-sm">金額</p>
            </div>
          </div>

          {/* Table Rows */}
          {invoice.items.map((item, index) => (
            <div key={index} className="grid grid-cols-12 border-b border-black last:border-b-0">
              <div className="col-span-6 p-3 border-r border-black">
                <p className="text-sm">{item.name}</p>
              </div>
              <div className="col-span-2 p-3 border-r border-black text-center">
                <p className="text-sm font-bold">{item.quantity}</p>
              </div>
              <div className="col-span-2 p-3 border-r border-black text-right">
                <p className="text-sm">¥{item.price.toLocaleString()}</p>
              </div>
              <div className="col-span-2 p-3 text-right">
                <p className="text-sm font-bold">¥{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Total Grid */}
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-8"></div>
        <div className="col-span-4">
          <div className="border-2 border-black">
            <div className="bg-gray-800 text-white p-3">
              <h3 className="font-bold text-sm text-center">合計</h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-gray-100 p-2 border border-black">
                  <p className="font-bold">小計</p>
                </div>
                <div className="p-2 border border-black text-right">
                  <p>¥{invoice.subtotal.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-gray-100 p-2 border border-black">
                  <p className="font-bold">消費税</p>
                </div>
                <div className="p-2 border border-black text-right">
                  <p>¥{invoice.tax.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-lg">
                <div className="bg-gray-800 text-white p-2">
                  <p className="font-bold">合計金額</p>
                </div>
                <div className="p-2 border-2 border-black text-right bg-gray-100">
                  <p className="font-bold">¥{invoice.total.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="grid grid-cols-12 gap-1 mt-8">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="h-1 bg-gray-800"></div>
        ))}
        <div className="col-span-12 text-center py-4">
          <p className="text-xs font-bold tracking-widest">ご利用いただきありがとうございました</p>
        </div>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="h-2 bg-gray-800"></div>
        ))}
      </div>
    </div>
  )
}