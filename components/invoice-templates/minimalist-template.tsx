"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface MinimalistTemplateProps {
  invoice: Invoice
  language: Language
}

export function MinimalistTemplate({ invoice, language }: MinimalistTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-12 bg-white text-black">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-gray-900 pb-6">
          {invoice.store.logo && (
            <img
              src={invoice.store.logo || "/placeholder.svg"}
              alt={invoice.store.companyName}
              className="h-12 w-auto object-contain"
              crossOrigin="anonymous"
            />
          )}
          <h1 className="text-4xl font-light tracking-wide">{t.invoice}</h1>
        </div>

        {/* Invoice Info */}
        <div className="grid grid-cols-2 gap-12">
          {/* Billing To */}
          <div>
            <h2 className="text-xs font-bold mb-4 text-gray-600 uppercase tracking-wider">{t.billTo}</h2>
            <div className="space-y-2 text-base">
              <p className="font-semibold text-lg">{invoice.customer.name}</p>
              <p className="text-gray-700">{invoice.customer.phone}</p>
              <p className="leading-relaxed text-gray-700">{invoice.customer.address}</p>
            </div>
          </div>

          {/* Billing From */}
          <div>
            <h2 className="text-xs font-bold mb-4 text-gray-600 uppercase tracking-wider">{t.billFrom}</h2>
            <div className="space-y-2 text-base">
              <p className="font-semibold text-lg">{invoice.store.companyName}</p>
              <p className="text-gray-700">{invoice.store.phone}</p>
              <p className="leading-relaxed text-gray-700">{invoice.store.address}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-900">
                <th className="text-left py-4 px-3 font-semibold text-base">{t.description}</th>
                <th className="text-center py-4 px-3 font-semibold text-base w-24">{t.qty}</th>
                <th className="text-right py-4 px-3 font-semibold text-base w-36">{t.price}</th>
                <th className="text-right py-4 px-3 font-semibold text-base w-36">{t.amount}</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="py-4 px-3 text-base">{item.name}</td>
                  <td className="py-4 px-3 text-center text-base">{item.quantity}</td>
                  <td className="py-4 px-3 text-right text-base">¥{item.price.toLocaleString()}</td>
                  <td className="py-4 px-3 text-right text-base font-semibold">
                    ¥{(item.price * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-96 space-y-3">
            <div className="flex justify-between py-2 text-base">
              <span>{t.subtotal}</span>
              <span className="font-semibold">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 text-base">
              <span>{t.vat}</span>
              <span className="font-semibold">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-4 border-t-2 border-gray-900 mt-3">
              <span className="text-xl font-bold">{t.total}</span>
              <span className="text-xl font-bold">¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-300 pt-6 mt-8">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              <p className="font-semibold mb-1">Payment Terms</p>
              <p>Net 30 days from invoice date</p>
            </div>
            <div className="text-sm text-gray-600 text-right">
              <p className="font-semibold mb-1">Questions?</p>
              <p>{invoice.store.phone}</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center mt-6 pt-4 border-t border-gray-200">Thank you for your business. This invoice is generated electronically and is valid without signature.</p>
        </div>

        {/* Invoice Number and Date */}
        <div className="flex justify-between text-sm text-gray-500 border-t border-gray-200 pt-4">
          <span>
            {t.invoiceNumber}: {invoice.invoiceNumber}
          </span>
          <span>
            {t.date}: {invoice.date}
          </span>
        </div>
      </div>
    </div>
  )
}
