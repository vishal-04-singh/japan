"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface New8TemplateProps {
  invoice: Invoice
  language: Language
}

export function New8Template({ invoice, language }: New8TemplateProps) {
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
      {/* Split Header */}
      <div className="border-b-8 border-black flex">
        {/* Left Half - Logo */}
        <div className="w-1/2 pt-8 pb-6 pl-8">
          <div className="flex items-start">
            <img 
              src={logoSrc}
              alt={invoice.store.companyName}
              className="h-20 w-auto object-contain"
            />
          </div>
          
        </div>
        
        {/* Right Half - Invoice Title */}
        <div className="w-1/2 pt-8 pb-6 pr-8 text-right">
          <div className="flex flex-col items-end">
            <div className="inline-block mb-2 border-b-4 border-black">
              <h1 className="text-5xl font-extrabold tracking-tighter uppercase">Invoice</h1>
            </div>
            <div className="mt-2">
              <span className="text-sm uppercase tracking-wider font-bold">No.</span>{' '}
              <span className="text-xl font-mono font-bold">{invoice.invoiceNumber}</span>
            </div>
            <div className="mt-1 text-sm">{invoice.date}</div>
          </div>
        </div>
      </div>
      
      {/* Company and Client Details */}
      <div className="flex py-8 px-8 border-b border-dashed">
        {/* From Section */}
        <div className="w-1/2 pr-6">
          <div className="flex">
            <div className="w-16 h-6  flex items-center justify-center border-2 border-black">
              <span className="text-black text-xs font-bold uppercase mb-1">From</span>
            </div>
            <div className="flex-1 h-6 border-t-2 border-b-2 border-r-2 border-black"></div>
          </div>
          <div className="">
            <div className="mb-2 font-semibold">{invoice.store.companyName}</div>
            <div className="text-sm">{invoice.store.address}</div>
            <div className="text-sm mt-2">{invoice.store.phone}</div>
          </div>
        </div>
        
        {/* To Section */}
        <div className="w-1/2 pl-6">
          <div className="flex">
            <div className="w-16 h-6 border-2 border-black flex items-center justify-center">
              <span className="text-black text-xs font-bold uppercase mb-1">To</span>
            </div>
            <div className="flex-1 h-6 border-t-2 border-b-2 border-r-2 border-black"></div>
          </div>
          <div className="mt-4">
            <div className="text-lg font-bold">{invoice.customer.name}</div>
            <div className="text-sm mt-2">{invoice.customer.address}</div>
            <div className="text-sm mt-2">{invoice.customer.phone}</div>
          </div>
        </div>
      </div>
      
      {/* Items Section */}
      <div className="px-8 py-8">
        {/* Heading */}
        <div className="flex">
          <div className="w-32 h-6 border-2 border-black flex items-center justify-center">
            <span className="text-black text-xs font-bold uppercase mb-1">Line Items</span>
          </div>
          <div className="flex-1 h-6 border-t-2 border-b-2 border-r-2 border-black"></div>
        </div>
        
        {/* Items Table */}
        <div className="mt-6">
          {/* Table Headers */}
          <div className="flex border-b-2 border-black pb-2 mb-4">
            <div className="w-1/2 text-sm font-bold uppercase tracking-wide">{t.description}</div>
            <div className="w-1/6 text-center text-sm font-bold uppercase tracking-wide">{t.qty}</div>
            <div className="w-1/6 text-right text-sm font-bold uppercase tracking-wide">{t.price}</div>
            <div className="w-1/6 text-right text-sm font-bold uppercase tracking-wide">{t.amount}</div>
          </div>
          
          {/* Items */}
          {invoice.items.map((item, idx) => (
            <div key={idx} className={`flex py-3 ${idx % 2 === 0 ? '' : ' bg-opacity-5'}`}>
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
      
      {/* Summary Section */}
      <div className="px-8 pb-8 flex">
        {/* Left Side - Notes */}
        <div className="w-1/2 pr-6">
          <div className="flex">
            <div className="w-16 h-6 border-2 border-black flex items-center justify-center">
              <span className="text-black text-xs font-bold uppercase mb-1">Notes</span>
            </div>
            <div className="flex-1 h-6 border-t-2 border-b-2 border-r-2 border-black"></div>
          </div>
          <div className="mt-4 text-sm">
            30日以内にお支払いください。<br/>
            ご利用いただきありがとうございます。
          </div>
          
          {/* Signature */}
          
        </div>
        
        {/* Right Side - Totals */}
        <div className="w-1/2 pl-6">
          <div className="flex">
            <div className="w-24 h-6 border-2 border-black flex items-center justify-center">
              <span className="text-black text-xs font-bold uppercase mb-1">Summary</span>
            </div>
            <div className="flex-1 h-6 border-t-2 border-b-2 border-r-2 border-black"></div>
          </div>
          <div className="mt-4 border-2 border-black">
            <div className="flex border-b border-black">
              <div className="w-1/2 p-3 border-2 border-black bg-opacity-5 font-medium">{t.subtotal}</div>
              <div className="w-1/2 p-3 text-right font-medium">¥{invoice.subtotal.toLocaleString()}</div>
            </div>
            <div className="flex border-b border-black">
              <div className="w-1/2 p-3 border-2 border-black bg-opacity-5 font-medium">{t.vat}</div>
              <div className="w-1/2 p-3 text-right font-medium">¥{invoice.tax.toLocaleString()}</div>
            </div>
            <div className="flex">
              <div className="w-1/2 p-3 border-2 border-black  font-bold text-black">{t.total}</div>
              <div className="w-1/2 p-3 text-right font-bold">¥{invoice.total.toLocaleString()}</div>
            </div>
          </div>
          
          {/* Stamp Area */}
          <div className="mt-6 flex justify-end">
            <div className="w-24 h-24 border-2 border-dashed border-black rounded-full flex items-center justify-center">
              <div className="text-xs text-center">
                <div className="font-bold">PAID</div>
                <div className="mt-1">{invoice.date}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}