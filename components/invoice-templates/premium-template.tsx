"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface PremiumTemplateProps {
  invoice: Invoice
  language: Language
}

export function PremiumTemplate({ invoice, language }: PremiumTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-12 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center border-b-2 border-yellow-500 pb-6">
          {invoice.store.logo && (
            <div className="flex justify-center mb-4">
              <img
                src={invoice.store.logo || "/placeholder.svg"}
                alt={invoice.store.companyName}
                className="h-12 w-auto object-contain brightness-0 invert opacity-90"
                crossOrigin="anonymous"
              />
            </div>
          )}
          <h1 className="text-5xl font-serif font-bold text-yellow-400 tracking-wide mb-4">{t.invoice}</h1>
          <div className="flex justify-center gap-8 text-base text-yellow-300">
            <span className="font-semibold">{invoice.invoiceNumber}</span>
            <span className="text-yellow-500">◆</span>
            <span className="font-semibold">{invoice.date}</span>
          </div>
        </div>

        {/* Invoice Info */}
        <div className="grid grid-cols-2 gap-8">
          {/* Billing To */}
          <div className="bg-purple-800/40 p-6 rounded-lg">
            <h2 className="text-sm font-bold mb-4 text-yellow-400 uppercase tracking-widest">{t.billTo}</h2>
            <div className="space-y-2 text-base">
              <p className="font-bold text-lg text-yellow-100">{invoice.customer.name}</p>
              <p className="text-gray-300">{invoice.customer.phone}</p>
              <p className="leading-relaxed text-gray-300">{invoice.customer.address}</p>
            </div>
          </div>

          {/* Billing From */}
          <div className="bg-purple-800/40 p-6 rounded-lg">
            <h2 className="text-sm font-bold mb-4 text-yellow-400 uppercase tracking-widest">{t.billFrom}</h2>
            <div className="space-y-2 text-base">
              <p className="font-bold text-lg text-yellow-100">{invoice.store.companyName}</p>
              <p className="text-gray-300">{invoice.store.phone}</p>
              <p className="leading-relaxed text-gray-300">{invoice.store.address}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="rounded-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-slate-900">
                <th className="text-left py-4 px-5 font-bold text-base">{t.description}</th>
                <th className="text-center py-4 px-5 font-bold text-base w-24">{t.qty}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.price}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.amount}</th>
              </tr>
            </thead>
            <tbody className="bg-slate-800/60">
              {invoice.items.map((item, index) => (
                <tr key={index}>
                  <td className="py-4 px-5 text-base">{item.name}</td>
                  <td className="py-4 px-5 text-center text-base font-semibold text-yellow-300">{item.quantity}</td>
                  <td className="py-4 px-5 text-right text-base">¥{item.price.toLocaleString()}</td>
                  <td className="py-4 px-5 text-right text-base font-bold text-yellow-400">
                    ¥{(item.price * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-96 bg-purple-800/40 p-6 rounded-lg space-y-3">
            <div className="flex justify-between py-2 text-base">
              <span className="text-gray-300">{t.subtotal}</span>
              <span className="font-semibold text-lg">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 text-base">
              <span className="text-gray-300">{t.vat}</span>
              <span className="font-semibold text-lg">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-4 border-t-2 border-yellow-500">
              <span className="text-xl font-bold text-yellow-400">{t.total}</span>
              <span className="text-xl font-bold text-yellow-400">¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-purple-900 to-slate-900 p-8 rounded-lg border-2 border-yellow-500">
          <div className="text-center mb-6">
            <p className="text-yellow-400 font-serif text-lg mb-2">◆ Premium Service Guarantee ◆</p>
            <p className="text-gray-300 text-sm">Excellence in Every Transaction</p>
          </div>
          <div className="grid grid-cols-2 gap-6 border-t border-yellow-500/30 pt-6">
            <div className="text-center">
              <p className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-1">Wire Transfer</p>
              <p className="text-gray-400 text-xs">SWIFT: EXAMPLEJPXXX</p>
              <p className="text-gray-400 text-xs">Account: JP12 3456 7890</p>
            </div>
            <div className="text-center">
              <p className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-1">Inquiries</p>
              <p className="text-gray-400 text-xs">{invoice.store.phone}</p>
              <p className="text-gray-400 text-xs">24/7 Premium Support</p>
            </div>
          </div>
          <p className="text-gray-500 text-xs text-center mt-6 italic">Your satisfaction is our commitment to excellence.</p>
        </div>
      </div>
    </div>
  )
}
