"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface New6TemplateProps {
  invoice: Invoice
  language: Language
}

export function New6Template({ invoice, language }: New6TemplateProps) {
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
      {/* Grid Layout Header */}
      <div className="grid grid-cols-12 gap-0">
        {/* Logo Column */}
        <div className="col-span-3 border-r-2 border-b-2 border-black p-4 flex items-center justify-center">
          <img 
            src={logoSrc}
            alt={invoice.store.companyName}
            className="max-h-20 w-auto object-contain"
          />
        </div>
        
        {/* Company Name */}
        <div className="col-span-5 border-r-2 border-b-2 border-black p-4">
          <div className="text-lg font-bold uppercase">{invoice.store.companyName}</div>
          <div className="text-sm mt-1">{invoice.store.address}</div>
          <div className="text-sm mt-1">{invoice.store.phone}</div>
        </div>
        
        {/* Invoice Title */}
        <div className="col-span-4 border-b-2 border-black p-4  bg-opacity-5 flex flex-col justify-center items-center">
          <h1 className="text-3xl font-bold tracking-tight text-center">請求書</h1>
          <h2 className="text-sm uppercase tracking-widest mt-4 text-center">INVOICE</h2>
        </div>
      </div>
      
      {/* Invoice Number and Date */}
      <div className="grid grid-cols-12 gap-0">
        <div className="col-span-6 border-r-2 border-b-2 border-black p-4">
            <div className="text-xs font-bold uppercase mb-2">Invoice No.</div>
            <div className="text-lg font-mono">{invoice.invoiceNumber}</div>
        </div>
        <div className="col-span-6 border-b-2 border-black p-4">
            <div className="text-xs font-bold uppercase mb-2">Date</div>
            <div className="text-lg font-mono">{invoice.date}</div>
        </div>
      </div>
      
      {/* Customer Details */}
      <div className="grid grid-cols-12 gap-0">
        <div className="col-span-3 border-r-2 border-b-2 border-black p-4 flex items-center">
          <div className="text-sm uppercase tracking-wider font-bold">Bill To:</div>
        </div>
        <div className="col-span-9 border-b-2 border-black p-4">
          <div className="text-xl font-bold">{invoice.customer.name}</div>
          <div className="text-sm mt-1">{invoice.customer.address}</div>
          <div className="text-sm mt-1">{invoice.customer.phone}</div>
        </div>
      </div>
      
      {/* Items Header */}
      <div className="grid grid-cols-12 gap-0">
        <div className="col-span-6 border-r-2 border-b-2 border-black p-3  bg-opacity-5">
          <div className="font-bold uppercase text-xs tracking-wider">{t.description}</div>
        </div>
        <div className="col-span-2 border-r-2 border-b-2 border-black p-3 bg-opacity-5 text-center">
          <div className="font-bold uppercase text-xs tracking-wider">{t.qty}</div>
        </div>
        <div className="col-span-2 border-r-2 border-b-2 border-black p-3  bg-opacity-5 text-center">
          <div className="font-bold uppercase text-xs tracking-wider">{t.price}</div>
        </div>
        <div className="col-span-2 border-b-2 border-black p-3 bg-opacity-5 text-center">
          <div className="font-bold uppercase text-xs tracking-wider">{t.amount}</div>
        </div>
      </div>
      
      {/* Items */}
      {invoice.items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-12 gap-0">
          <div className="col-span-6 border-r-2 border-b border-black p-3">
            <div className="font-medium">{item.name}</div>
          </div>
          <div className="col-span-2 border-r-2 border-b border-black p-3 text-center">
            {item.quantity}
          </div>
          <div className="col-span-2 border-r-2 border-b border-black p-3 text-right">
            ¥{item.price.toLocaleString()}
          </div>
          <div className="col-span-2 border-b border-black p-3 text-right font-bold">
            ¥{(item.price * item.quantity).toLocaleString()}
          </div>
        </div>
      ))}
      
      {/* Empty Row */}
      <div className="grid grid-cols-12 gap-0 h-8">
        <div className="col-span-6 border-r-2 border-black"></div>
        <div className="col-span-6"></div>
      </div>
      
      {/* Totals */}
      <div className="grid grid-cols-12 gap-0">
        <div className="col-span-6 border-r-2 border-black p-6 border-t-2">
          <div className="text-sm leading-relaxed">
            <div className="font-bold uppercase text-xs tracking-wider mb-2">Payment Terms</div>
            お支払い期限は請求書発行日より30日以内となります。<br />
            ご不明な点がございましたら、お気軽にお問い合わせください。
          </div>
        </div>
        <div className="col-span-6 border-t-2 border-black">
          <div className="grid grid-cols-6 gap-0">
            <div className="col-span-3 border-b border-black p-3">
              <div className="text-sm font-medium">{t.subtotal}</div>
            </div>
            <div className="col-span-3 border-b border-black p-3 text-right">
              <div className="text-sm font-medium">¥{invoice.subtotal.toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-6 gap-0">
            <div className="col-span-3 border-b border-black p-3">
              <div className="text-sm font-medium">{t.vat}</div>
            </div>
            <div className="col-span-3 border-b border-black p-3 text-right">
              <div className="text-sm font-medium">¥{invoice.tax.toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-6 gap-0  bg-opacity-5">
            <div className="col-span-3 p-4">
              <div className="text-lg font-bold">{t.total}</div>
            </div>
            <div className="col-span-3 p-4 text-right">
              <div className="text-lg font-bold">¥{invoice.total.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="grid grid-cols-12 gap-0 border-t-2 border-black mt-8">
        <div className="col-span-8 p-4">
          <div className="text-xs uppercase tracking-wider font-bold mb-2">Thank you for your business</div>
        </div>
        <div className="col-span-4 p-4 flex flex-col items-end">
          <div className="border-b border-black w-32 h-12"></div>
          <div className="text-xs mt-2">署名 / Signature</div>
        </div>
      </div>
    </div>
  )
}