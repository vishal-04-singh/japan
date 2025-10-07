"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface TechTemplateProps {
  invoice: Invoice
  language: Language
}

export function TechTemplate({ invoice, language }: TechTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-12 bg-slate-900 text-white">
      <div className="space-y-8">
        {/* Header */}
        <div className="border-l-4 border-cyan-400 pl-6">
          <div className="flex items-center justify-between mb-3">
            {invoice.store.logo && (
              <img
                src={invoice.store.logo || "/placeholder.svg"}
                alt={invoice.store.companyName}
                className="h-12 w-auto object-contain brightness-0 invert"
                crossOrigin="anonymous"
              />
            )}
            <h1 className="text-4xl font-bold text-cyan-400">{t.invoice}</h1>
          </div>
          <div className="flex gap-6 text-base text-gray-400">
            <span className="font-mono">{invoice.invoiceNumber}</span>
            <span>|</span>
            <span>{invoice.date}</span>
          </div>
        </div>

        {/* Invoice Info */}
        <div className="grid grid-cols-2 gap-8">
          {/* Billing To */}
          <div className="p-6 rounded-lg bg-slate-800/70">
            <h2 className="text-xs font-bold mb-4 text-cyan-400 uppercase tracking-wider">{t.billTo}</h2>
            <div className="space-y-2 text-base">
              <p className="font-bold text-lg text-white">{invoice.customer.name}</p>
              <p className="text-gray-300">{invoice.customer.phone}</p>
              <p className="leading-relaxed text-gray-300">{invoice.customer.address}</p>
            </div>
          </div>

          {/* Billing From */}
          <div className="p-6 rounded-lg bg-slate-800/70">
            <h2 className="text-xs font-bold mb-4 text-cyan-400 uppercase tracking-wider">{t.billFrom}</h2>
            <div className="space-y-2 text-base">
              <p className="font-bold text-lg text-white">{invoice.store.companyName}</p>
              <p className="text-gray-300">{invoice.store.phone}</p>
              <p className="leading-relaxed text-gray-300">{invoice.store.address}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="rounded-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-cyan-400/20">
                <th className="text-left py-4 px-5 font-bold text-cyan-400 text-base">{t.description}</th>
                <th className="text-center py-4 px-5 font-bold text-cyan-400 text-base w-24">{t.qty}</th>
                <th className="text-right py-4 px-5 font-bold text-cyan-400 text-base w-36">{t.price}</th>
                <th className="text-right py-4 px-5 font-bold text-cyan-400 text-base w-36">{t.amount}</th>
              </tr>
            </thead>
            <tbody className="bg-slate-800/50">
              {invoice.items.map((item, index) => (
                <tr key={index}>
                  <td className="py-4 px-5 text-base">{item.name}</td>
                  <td className="py-4 px-5 text-center text-base">{item.quantity}</td>
                  <td className="py-4 px-5 text-right text-base font-mono">¥{item.price.toLocaleString()}</td>
                  <td className="py-4 px-5 text-right text-base font-bold font-mono">
                    ¥{(item.price * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-96 p-6 rounded-lg bg-slate-800/70 space-y-3">
            <div className="flex justify-between py-2 text-base">
              <span>{t.subtotal}</span>
              <span className="font-mono">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 text-base">
              <span>{t.vat}</span>
              <span className="font-mono">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-4 border-t-2 border-cyan-400">
              <span className="text-xl font-bold text-cyan-400">{t.total}</span>
              <span className="text-xl font-bold text-cyan-400 font-mono">¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-l-4 border-cyan-400 pl-6 bg-slate-800/50 p-6 rounded-lg">
          <div className="flex items-center gap-6 mb-4">
            <div className="flex-1">
              <p className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2 font-mono">[PAYMENT_INFO]</p>
              <p className="text-gray-300 text-sm">Cryptocurrency accepted: BTC, ETH, USDT</p>
              <p className="text-gray-300 text-sm">Traditional: Bank Transfer, Card</p>
            </div>
            <div className="h-16 w-px bg-cyan-400/30"></div>
            <div className="flex-1">
              <p className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2 font-mono">[SUPPORT]</p>
              <p className="text-gray-300 text-sm font-mono">{invoice.store.phone}</p>
              <p className="text-gray-400 text-xs font-mono">support@{invoice.store.companyName.toLowerCase().replace(/\s+/g, '')}.com</p>
            </div>
          </div>
          <div className="border-t border-cyan-400/30 pt-4 mt-4">
            <p className="text-gray-500 text-xs font-mono text-center">// Generated on {new Date().toISOString().split('T')[0]} | Payment due within 30 days | Late fee applies after due date</p>
          </div>
        </div>
      </div>
    </div>
  )
}
