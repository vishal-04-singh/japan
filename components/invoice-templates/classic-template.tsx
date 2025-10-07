"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface ClassicTemplateProps {
  invoice: Invoice
  language: Language
}

export function ClassicTemplate({ invoice, language }: ClassicTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-12 bg-amber-50 text-black border-4 border-double border-amber-800">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center border-b-4 border-double border-amber-800 pb-6">
          {invoice.store.logo && (
            <div className="flex justify-center mb-4">
              <img
                src={invoice.store.logo || "/placeholder.svg"}
                alt={invoice.store.companyName}
                className="h-12 w-auto object-contain"
                crossOrigin="anonymous"
              />
            </div>
          )}
          <h1 className="text-5xl font-serif font-bold text-amber-900 mb-4">{t.invoice}</h1>
          <div className="flex justify-center gap-8 text-base text-amber-700">
            <span>
              {t.invoiceNumber}: {invoice.invoiceNumber}
            </span>
            <span>|</span>
            <span>
              {t.date}: {invoice.date}
            </span>
          </div>
        </div>

        {/* Invoice Info */}
        <div className="grid grid-cols-2 gap-8">
          {/* Billing To */}
          <div className="border-2 border-amber-700 bg-white">
            <h2 className="text-sm font-bold bg-amber-700 text-white px-4 py-2 mb-4">{t.billTo}</h2>
            <div className="space-y-2 text-base px-4 pb-4">
              <p className="font-bold text-lg">{invoice.customer.name}</p>
              <p>{invoice.customer.phone}</p>
              <p className="leading-relaxed">{invoice.customer.address}</p>
            </div>
          </div>

          {/* Billing From */}
          <div className="border-2 border-amber-700 bg-white">
            <h2 className="text-sm font-bold bg-amber-700 text-white px-4 py-2 mb-4">{t.billFrom}</h2>
            <div className="space-y-2 text-base px-4 pb-4">
              <p className="font-bold text-lg">{invoice.store.companyName}</p>
              <p>{invoice.store.phone}</p>
              <p className="leading-relaxed">{invoice.store.address}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="border-2 border-amber-700 bg-white">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-amber-700 text-white">
                <th className="text-left py-4 px-5 font-bold text-base">{t.description}</th>
                <th className="text-center py-4 px-5 font-bold text-base w-24">{t.qty}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.price}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.amount}</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index} className="border-b border-amber-300">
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
          <div className="w-96 border-2 border-amber-700 bg-white">
            <div className="flex justify-between py-3 px-5 border-b border-amber-300 text-base">
              <span className="font-bold">{t.subtotal}</span>
              <span className="font-bold">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-3 px-5 border-b border-amber-300 text-base">
              <span className="font-bold">{t.vat}</span>
              <span className="font-bold">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-4 px-5 bg-amber-700 text-white">
              <span className="text-xl font-bold">{t.total}</span>
              <span className="text-xl font-bold">¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-4 border-double border-amber-800 pt-6 bg-amber-50 p-8 text-center">
          <div className="border-4 border-double border-amber-700 p-6 bg-white">
            <p className="text-sm font-serif text-amber-900 mb-3">✦ PAYMENT INFORMATION ✦</p>
            <p className="text-sm text-amber-800 leading-relaxed">Please remit payment within 30 days of invoice date.</p>
            <p className="text-sm text-amber-800 leading-relaxed">Make checks payable to: {invoice.store.companyName}</p>
            <p className="text-xs text-amber-700 mt-4 italic">Thank you for choosing our services. Your satisfaction is our priority.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
