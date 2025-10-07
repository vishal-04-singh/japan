"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface ModernTemplateProps {
  invoice: Invoice
  language: Language
}

export function ModernTemplate({ invoice, language }: ModernTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-12 bg-gradient-to-br from-blue-50 to-purple-50 text-black">
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            {invoice.store.logo && (
              <img
                src={invoice.store.logo || "/placeholder.svg"}
                alt={invoice.store.companyName}
                className="h-12 w-auto object-contain brightness-0 invert"
                crossOrigin="anonymous"
              />
            )}
            <h1 className="text-4xl font-bold">{t.invoice}</h1>
          </div>
          <div className="flex justify-between text-base">
            <span>
              {t.invoiceNumber}: {invoice.invoiceNumber}
            </span>
            <span>
              {t.date}: {invoice.date}
            </span>
          </div>
        </div>

        {/* Invoice Info */}
        <div className="grid grid-cols-2 gap-8">
          {/* Billing To */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-sm font-bold mb-4 text-blue-600">{t.billTo}</h2>
            <div className="space-y-2 text-base">
              <p className="font-bold text-lg">{invoice.customer.name}</p>
              <p>{invoice.customer.phone}</p>
              <p className="leading-relaxed">{invoice.customer.address}</p>
            </div>
          </div>

          {/* Billing From */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-sm font-bold mb-4 text-purple-600">{t.billFrom}</h2>
            <div className="space-y-2 text-base">
              <p className="font-bold text-lg">{invoice.store.companyName}</p>
              <p>{invoice.store.phone}</p>
              <p className="leading-relaxed">{invoice.store.address}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                <th className="text-left py-4 px-5 font-bold text-base">{t.description}</th>
                <th className="text-center py-4 px-5 font-bold text-base w-24">{t.qty}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.price}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.amount}</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-4 px-5 text-base">{item.name}</td>
                  <td className="py-4 px-5 text-center text-base">{item.quantity}</td>
                  <td className="py-4 px-5 text-right text-base">¥{item.price.toLocaleString()}</td>
                  <td className="py-4 px-5 text-right text-base font-bold">
                    ¥{(item.price * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-96 bg-white p-6 rounded-xl shadow-sm space-y-3">
            <div className="flex justify-between py-2 text-base">
              <span className="font-semibold">{t.subtotal}</span>
              <span className="font-semibold">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 text-base">
              <span className="font-semibold">{t.vat}</span>
              <span className="font-semibold">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-4 border-t-2 border-blue-500">
              <span className="text-xl font-bold">{t.total}</span>
              <span className="text-xl font-bold text-blue-600">¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl border-l-4 border-blue-600">
          <div className="grid grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-bold text-blue-600 mb-2">Payment Methods</p>
              <p className="text-gray-600">Bank Transfer, Credit Card</p>
            </div>
            <div>
              <p className="font-bold text-purple-600 mb-2">Due Date</p>
              <p className="text-gray-600">Within 30 days</p>
            </div>
            <div>
              <p className="font-bold text-blue-600 mb-2">Contact</p>
              <p className="text-gray-600">{invoice.store.phone}</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4 pt-4 border-t border-gray-300 text-center">We appreciate your prompt payment. For inquiries, please contact us during business hours.</p>
        </div>
      </div>
    </div>
  )
}
