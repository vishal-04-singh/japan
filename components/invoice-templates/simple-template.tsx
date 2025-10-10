"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface SimpleTemplateProps {
  invoice: Invoice
  language: Language
}

export function SimpleTemplate({ invoice, language }: SimpleTemplateProps) {
  const t = translations[language]

  // Normalize logo path so entries like './logos/1.svg' point to '/logos/1.svg' (public folder)
  const rawLogo = invoice.store.logo || ''
  const logoSrc = rawLogo
    ? rawLogo.startsWith('/')
      ? rawLogo
      : rawLogo.replace(/^\.\//, '/')
    : '/placeholder.svg'

  return (
    <div className="w-full max-w-[210mm] mx-auto p-6 bg-white text-black text-sm  ">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-start gap-4">
         <p className="text-2xl font-bold">パソコン工房 </p><br />
         <p className="text-2xl font-bold"> 全国店舗情報</p>
        </div>

        <div className="text-right">
          <h1 className="text-5xl font-serif font-bold leading-tight">請求書</h1>
          <div className="text-xs mt-2">#{invoice.invoiceNumber}</div>
        </div>
      </div>

      {/* Billing boxes */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="border border-black p-4">
          <div className="text-sm mb-2 font-semibold">請求先:</div>
          <div className="text-base font-medium">{invoice.customer.name}</div>
          <div className="text-sm mt-2">{invoice.customer.phone}</div>
          <div className="text-sm mt-2 leading-relaxed">{invoice.customer.address}</div>
        </div>

        <div className="border border-black p-4">
          <div className="text-sm mb-2 font-semibold">請求元:</div>
          <div className="text-base font-medium">{invoice.store.companyName}</div>
          <div className="text-sm mt-2">{invoice.store.phone}</div>
          <div className="text-sm mt-2 leading-relaxed">{invoice.store.address}</div>
        </div>
      </div>

      {/* Column titles */}
      <div className="flex items-center border-t border-b py-3">
        <div className="w-1/2 text-left font-semibold">{t.description}</div>
        <div className="w-1/6 text-center font-semibold">{t.qty}</div>
        <div className="w-1/6 text-right font-semibold">{t.price}</div>
        <div className="w-1/6 text-right font-semibold">{t.amount}</div>
      </div>

      {/* Items list (allow multi-line description) */}
      <div className="space-y-4 my-4">
        {invoice.items.map((item, idx) => (
          <div key={idx} className="flex items-start border-b pb-3">
            <div className="w-1/2 pr-4">
              <div className="font-medium whitespace-pre-wrap">{item.name}</div>
            </div>
            <div className="w-1/6 text-center">{item.quantity}</div>
            <div className="w-1/6 text-right">¥{item.price.toLocaleString()}</div>
            <div className="w-1/6 text-right font-bold">¥{(item.price * item.quantity).toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <div className="border-t border-dashed" />
      </div>

      {/* Totals */}
      <div className="flex justify-end mt-6">
        <div className="w-80">
          <div className="flex justify-between py-3 px-4">
            <span>小計</span>
            <span>¥{invoice.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between py-3 px-4">
            <span>付加価値税(10%)</span>
            <span>¥{invoice.tax.toLocaleString()}</span>
          </div>
          <div className="border-t mt-2 pt-3 flex justify-between items-center font-bold text-xl">
            <span>合計</span>
            <span>¥{invoice.total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Footer notice */}
      <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-700 mb-4">
        <div>
          <p className="mb-2">交換またはクレームの場合には、</p>
          <p>店舗チームによる商品の検査が必須となります。</p>
        </div>
        <div className="text-right flex flex-col items-end">
          <img src="/logos/sign1.png" alt="" className="h-10 w-auto" />
          <p className="text-xl ">署名</p>
        </div>
      </div>
    </div>
  )
}
