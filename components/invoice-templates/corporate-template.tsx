"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface CorporateTemplateProps {
  invoice: Invoice
  language: Language
}

export function CorporateTemplate({ invoice, language }: CorporateTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto bg-white text-black">
      <div className="space-y-0">
        {/* Header */}
        <div className="bg-gray-800 text-white p-8">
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
        <div className="grid grid-cols-2 gap-0 p-12 pb-8">
          {/* Billing To */}
          <div className="pr-8">
            <h2 className="text-sm font-bold mb-4 bg-gray-200 px-4 py-2">{t.billTo}</h2>
            <div className="space-y-2 text-base px-4">
              <p className="font-bold text-lg">{invoice.customer.name}</p>
              <p>{invoice.customer.phone}</p>
              <p className="leading-relaxed">{invoice.customer.address}</p>
            </div>
          </div>

          {/* Billing From */}
          <div className="pl-8">
            <h2 className="text-sm font-bold mb-4 bg-gray-200 px-4 py-2">{t.billFrom}</h2>
            <div className="space-y-2 text-base px-4">
              <p className="font-bold text-lg">{invoice.store.companyName}</p>
              <p>{invoice.store.phone}</p>
              <p className="leading-relaxed">{invoice.store.address}</p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="px-12 pb-8">
          <table className="w-full border-collapse border-2 border-gray-300">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="text-left py-4 px-5 font-bold text-base">{t.description}</th>
                <th className="text-center py-4 px-5 font-bold text-base w-24">{t.qty}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.price}</th>
                <th className="text-right py-4 px-5 font-bold text-base w-36">{t.amount}</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index} className="border-b border-gray-300">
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
        <div className="flex justify-end px-12 pb-8">
          <div className="w-96 border-2 border-gray-300">
            <div className="flex justify-between py-3 px-5 border-b border-gray-300 text-base">
              <span className="font-bold">{t.subtotal}</span>
              <span className="font-bold">¥{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-3 px-5 border-b border-gray-300 text-base">
              <span className="font-bold">{t.vat}</span>
              <span className="font-bold">¥{invoice.tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-4 px-5 bg-gray-800 text-white">
              <span className="text-xl font-bold">{t.total}</span>
              <span className="text-xl font-bold">¥{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-800 text-white p-8">
          <div className="flex justify-between items-start mb-4">
            <div className="w-1/3">
              <p className="text-xs font-bold uppercase tracking-wider mb-2">Bank Details</p>
              <p className="text-xs text-gray-300">Bank: Example Bank Ltd.</p>
              <p className="text-xs text-gray-300">Account: **** **** 1234</p>
            </div>
            <div className="w-1/3 text-center">
              <p className="text-xs font-bold uppercase tracking-wider mb-2">Payment Terms</p>
              <p className="text-xs text-gray-300">Net 30 Days</p>
              <p className="text-xs text-gray-300">Late Fee: 1.5% per month</p>
            </div>
            <div className="w-1/3 text-right">
              <p className="text-xs font-bold uppercase tracking-wider mb-2">Support</p>
              <p className="text-xs text-gray-300">{invoice.store.phone}</p>
              <p className="text-xs text-gray-300">Mon-Fri 9AM-6PM</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 text-center pt-4 border-t border-gray-700">This is a computer-generated invoice and is legally binding. © {new Date().getFullYear()} {invoice.store.companyName}. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}
