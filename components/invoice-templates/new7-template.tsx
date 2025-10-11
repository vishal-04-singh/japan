"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface New7TemplateProps {
  invoice: Invoice
  language: Language
}

export function New7Template({ invoice, language }: New7TemplateProps) {
  const t = translations[language]

  // Normalize logo path
  const rawLogo = invoice.store.logo || ''
  const logoSrc = rawLogo
    ? rawLogo.startsWith('/')
      ? rawLogo
      : rawLogo.replace(/^\.\//, '/')
    : '/placeholder.svg'

  return (
    <div className="w-full max-w-[210mm] mx-auto bg-white text-black" data-invoice-root="true">
      {/* Sidebar Layout */}
      <div className="flex h-full">
        {/* Left Sidebar */}
        <div className="w-1/3 border-r-4 border-black p-6 min-h-[297mm]">
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center">
            <img 
              src={logoSrc}
              alt={invoice.store.companyName}
              className="h-20 w-auto mb-4 object-contain"
            />
            <div className="text-center">
              <div className="font-bold text-lg">{invoice.store.companyName}</div>
            </div>
          </div>
          
          {/* Company Info */}
          <div className="mb-8">
            <div className="text-sm mb-2">
              {invoice.store.address}
            </div>
            <div className="text-sm">
              {invoice.store.phone}
            </div>
          </div>
          
          {/* Invoice Number */}
          <div className="mb-8 border-t border-b border-black py-4">
            <div className="text-xs uppercase tracking-widest font-bold mb-1">Invoice Number</div>
            <div className="text-2xl font-bold">#{invoice.invoiceNumber}</div>
          </div>
          
          {/* Invoice Date */}
          <div className="mb-8">
            <div className="text-xs uppercase tracking-widest font-bold mb-1">Date</div>
            <div className="text-lg">{invoice.date}</div>
          </div>
          
          {/* Customer Details */}
          <div className="mt-12">
            <div className="inline-block border-b-2 border-black mb-2">
              <span className="text-xs uppercase tracking-widest font-bold">Bill To</span>
            </div>
            <div className="text-lg font-bold">{invoice.customer.name}</div>
            <div className="text-sm mt-2">
              {invoice.customer.address}
            </div>
            <div className="text-sm mt-1">
              {invoice.customer.phone}
            </div>
          </div>
          
          {/* Signature Area */}
          
        </div>
        
        {/* Main Content */}
        <div className="w-2/3 p-6">
          {/* Header */}
          <div className="border-b-2 border-black mb-8 pb-2">
            <h1 className="text-4xl font-bold">請求書</h1>
            <h2 className="text-sm uppercase tracking-widest mt-1">INVOICE</h2>
          </div>
          
          {/* Items Table */}
          <div className="mb-10">
            {/* Table Header */}
            <div className="flex border-b-2 border-black mb-4 pb-2">
              <div className="w-1/2 font-bold uppercase text-xs tracking-wider">{t.description}</div>
              <div className="w-1/6 text-center font-bold uppercase text-xs tracking-wider">{t.qty}</div>
              <div className="w-1/6 text-right font-bold uppercase text-xs tracking-wider">{t.price}</div>
              <div className="w-1/6 text-right font-bold uppercase text-xs tracking-wider">{t.amount}</div>
            </div>
            
            {/* Items */}
            <div className="divide-y border-dashed">
              {invoice.items.map((item, idx) => (
                <div key={idx} className="flex py-3">
                  <div className="w-1/2 pr-4">
                    <div className="font-medium">{item.name}</div>
                  </div>
                  <div className="w-1/6 text-center">{item.quantity}</div>
                  <div className="w-1/6 text-right">¥{item.price.toLocaleString()}</div>
                  <div className="w-1/6 text-right font-bold">¥{(item.price * item.quantity).toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Totals */}
          <div className="flex justify-end mt-8">
            <div className="w-72 border-t-2 border-black">
              <div className="flex justify-between py-3">
                <div className="text-sm">{t.subtotal}</div>
                <div className="font-medium">¥{invoice.subtotal.toLocaleString()}</div>
              </div>
              <div className="flex justify-between py-3 border-b border-dashed">
                <div className="text-sm">{t.vat}</div>
                <div className="font-medium">¥{invoice.tax.toLocaleString()}</div>
              </div>
              <div className="flex justify-between py-4 mt-2">
                <div className="font-bold text-xl">{t.total}</div>
                <div className="font-bold text-xl">¥{invoice.total.toLocaleString()}</div>
              </div>
            </div>
          </div>
          
          {/* Notes */}
          <div className="mt-16 pt-8 border-t border-dashed">
            <div className="font-bold uppercase text-xs tracking-wider mb-2">Notes</div>
            <p className="text-sm leading-relaxed">
              お支払い期限は請求書発行日より30日以内となります。<br />
              ご不明な点がございましたら、お気軽にお問い合わせください。
            </p>
          </div>
          
          {/* Thank You */}
         
        </div>
      </div>
    </div>
  )
}