"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface CreativeTemplateProps {
  invoice: Invoice
  language: Language
}

export function CreativeTemplate({ invoice, language }: CreativeTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-12 bg-gradient-to-br from-orange-50 via-pink-50 to-yellow-50 text-black">
      <div className="space-y-8">
        {/* Header */}
        <div className="relative pl-6">
          <div className="absolute -left-2 top-0 bottom-0 w-2 bg-gradient-to-b from-orange-500 via-pink-500 to-yellow-500 rounded-full"></div>
          <div className="flex items-center justify-between mb-3">
            {invoice.store.logo && (
              <img
                src={invoice.store.logo || "/placeholder.svg"}
                alt={invoice.store.companyName}
                className="h-12 w-auto object-contain"
                crossOrigin="anonymous"
              />
            )}
            <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 via-pink-600 to-yellow-600 bg-clip-text text-transparent">
              {t.invoice}
            </h1>
          </div>
          <div className="flex gap-6 mt-3 text-base text-gray-600">
            <span className="font-semibold">{invoice.invoiceNumber}</span>
            <span>•</span>
            <span>{invoice.date}</span>
          </div>
        </div>

        {/* Invoice Info */}
        <div className="grid grid-cols-2 gap-8">
          {/* Billing To */}
          <div className="bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg border-l-4 border-orange-500">
            <h2 className="text-sm font-bold mb-4 text-orange-600">{t.billTo}</h2>
            <div className="space-y-2 text-base">
              <p className="font-bold text-lg">{invoice.customer.name}</p>
              <p className="text-gray-700">{invoice.customer.phone}</p>
              <p className="leading-relaxed text-gray-700">{invoice.customer.address}</p>
            </div>
          </div>

          {/* Billing From */}
          <div className="bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg border-l-4 border-pink-500">
            <h2 className="text-sm font-bold mb-4 text-pink-600">{t.billFrom}</h2>
            <div className="space-y-2 text-base">
              <p className="font-bold text-lg">{invoice.store.companyName}</p>
              <p className="text-gray-700">{invoice.store.phone}</p>
              <p className="leading-relaxed text-gray-700">{invoice.store.address}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-orange-500 via-pink-500 to-yellow-500 text-white">
                <th className="text-left py-4 px-5 font-bold text-base">{t.description}</th>
                <th className="text-center py-4 px-5 font-bold text-base w-24">{t.qty}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.price}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.amount}</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index}>
                  <td className="py-4 px-5 text-base">{item.name}</td>
                  <td className="py-4 px-5 text-center text-base font-semibold">{item.quantity}</td>
                  <td className="py-4 px-5 text-right text-base">¥{item.price.toLocaleString()}</td>
                  <td className="py-4 px-5 text-right text-base font-bold text-pink-600">
                    ¥{(item.price * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-96 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg space-y-3">
            <div className="flex justify-between py-2 text-base">
              <span className="font-semibold">{t.subtotal}</span>
              <span className="font-semibold">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 text-base">
              <span className="font-semibold">{t.vat}</span>
              <span className="font-semibold">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-4 border-t-2 border-orange-500">
              <span className="text-xl font-bold">{t.total}</span>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                ¥{invoice.total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative pl-6">
          <div className="absolute -left-2 top-0 bottom-0 w-2 bg-gradient-to-b from-orange-500 via-pink-500 to-yellow-500 rounded-full"></div>
          <div className="bg-white/90 backdrop-blur p-8 rounded-2xl shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1">
                <p className="text-xs font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent mb-2">💳 PAYMENT OPTIONS</p>
                <p className="text-sm text-gray-600">Cash, Credit Card, Bank Transfer, PayPal</p>
              </div>
              <div className="h-12 w-px bg-gradient-to-b from-orange-500 to-pink-500"></div>
              <div className="flex-1">
                <p className="text-xs font-bold bg-gradient-to-r from-pink-600 to-yellow-600 bg-clip-text text-transparent mb-2">📞 REACH US</p>
                <p className="text-sm text-gray-600">{invoice.store.phone}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 text-center pt-4 border-t border-gradient-to-r from-orange-200 via-pink-200 to-yellow-200">✨ Thank you for your trust! We look forward to serving you again. ✨</p>
          </div>
        </div>
      </div>
    </div>
  )
}
