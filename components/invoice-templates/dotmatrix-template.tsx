"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface DotMatrixTemplateProps {
  invoice: Invoice
  language: Language
}

export function DotMatrixTemplate({ invoice, language }: DotMatrixTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-6 bg-white text-black font-mono text-sm">
      {/* Dot Matrix Header */}
      <div className="text-center mb-6">
        <div className="text-xs mb-2">
          {'◦ '.repeat(50)}
        </div>
        <pre className="text-2xl font-bold tracking-widest">
{`
████ ████ ████ ████
█  █ █  █ █    █  █ 
████ ████ ████ ████
█  █ █  █    █ █  █
████ ████ ████ ████
`}
        </pre>
        <div className="text-xs mb-2">
          {'◦ '.repeat(50)}
        </div>
        <p className="font-bold text-lg tracking-[0.5em]">請求書番号: {invoice.invoiceNumber}</p>
        <p className="text-sm">発行日: {invoice.date}</p>
      </div>

      {/* ASCII Art Divider */}
      <div className="text-center mb-6">
        <pre className="text-xs">
{`
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
`}
        </pre>
      </div>

      {/* Company Info in ASCII Box */}
      <div className="mb-6">
        <pre className="text-xs">
{`┌────────────────────────────────────────────────────────────────────────────┐
│ 請求元                                                                       │
├────────────────────────────────────────────────────────────────────────────┤`}
        </pre>
        <pre className="text-sm">
{`│ ${invoice.store.companyName.padEnd(74)} │
│ ${invoice.store.address.padEnd(74)} │
│ 電話: ${invoice.store.phone.padEnd(67)} │`}
        </pre>
        <pre className="text-xs">
{`└────────────────────────────────────────────────────────────────────────────┘`}
        </pre>
      </div>

      {/* Customer Info in ASCII Box */}
      <div className="mb-6">
        <pre className="text-xs">
{`┌────────────────────────────────────────────────────────────────────────────┐
│ 請求先                                                                       │
├────────────────────────────────────────────────────────────────────────────┤`}
        </pre>
        <pre className="text-sm">
{`│ ${invoice.customer.name.padEnd(74)} │
│ ${invoice.customer.address.padEnd(74)} │
│ 電話: ${invoice.customer.phone.padEnd(20)} メール: ${invoice.customer.email.padEnd(34)} │`}
        </pre>
        <pre className="text-xs">
{`└────────────────────────────────────────────────────────────────────────────┘`}
        </pre>
      </div>

      {/* Items Table in ASCII */}
      <div className="mb-6">
        <pre className="text-xs">
{`┌──────────────────────────────────────────┬─────┬────────────┬──────────────┐
│ 商品名                                     │ 数量│     単価   │      金額    │
├──────────────────────────────────────────┼─────┼────────────┼──────────────┤`}
        </pre>
        {invoice.items.map((item, index) => (
          <pre key={index} className="text-sm">
{`│ ${item.name.slice(0, 40).padEnd(40)} │ ${String(item.quantity).padStart(3)} │ ¥${item.price.toLocaleString().padStart(9)} │ ¥${(item.price * item.quantity).toLocaleString().padStart(11)} │`}
          </pre>
        ))}
        <pre className="text-xs">
{`└──────────────────────────────────────────┴─────┴────────────┴──────────────┘`}
        </pre>
      </div>

      {/* Totals in ASCII Box */}
      <div className="flex justify-end mb-6">
        <div>
          <pre className="text-xs">
{`┌──────────────┬──────────────┐
│    小計      │ ¥${invoice.subtotal.toLocaleString().padStart(11)} │
├──────────────┼──────────────┤
│    消費税    │ ¥${invoice.tax.toLocaleString().padStart(11)} │
├──────────────┼──────────────┤`}
          </pre>
          <pre className="text-sm font-bold">
{`│   合計金額   │ ¥${invoice.total.toLocaleString().padStart(11)} │`}
          </pre>
          <pre className="text-xs">
{`└──────────────┴──────────────┘`}
          </pre>
        </div>
      </div>

      {/* Footer with dots */}
      <div className="text-center">
        <div className="text-xs mb-2">
          {'◦ '.repeat(50)}
        </div>
        <p className="text-xs font-bold tracking-[0.3em]">ご利用ありがとうございました</p>
        <div className="text-xs mt-2">
          {'◦ '.repeat(50)}
        </div>
        <pre className="text-xs mt-4">
{`▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
                請求書の控えとして大切に保管してください
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓`}
        </pre>
      </div>
    </div>
  )
}