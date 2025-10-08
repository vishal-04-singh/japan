"use client"

import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface LedgerTemplateProps {
  invoice: Invoice
  language: Language
}

export function LedgerTemplate({ invoice, language }: LedgerTemplateProps) {
  const t = translations[language]

  return (
    <div className="w-full max-w-[210mm] mx-auto p-8 bg-white text-black ">
      {/* Ledger Header */}
      <div className="border-b-4 border-gray-800 mb-8 pb-4">
        <div className="flex justify-between items-center ">
          <div>
            <h1 className="text-4xl font-bold mb-4">請求書</h1>
            <p className="text-sm mt-1 font-bold">請求書番号: {invoice.invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold mb-4">{invoice.store.companyName}</p>
            <p className="text-sm">発行日: {invoice.date}</p>
          </div>
        </div>
      </div>

      {/* Ledger-style Information Rows */}
      <div className="mb-8 space-y-0">
        {/* Row 1 */}
        <div className="grid grid-cols-4 border-b border-gray-800">
          <div className="p-3 bg-gray-100 border-r border-gray-800 font-bold text-sm">
            請求元
          </div>
          <div className="p-3 border-r border-gray-800 col-span-3 text-sm">
            <strong>{invoice.store.companyName}</strong><br/>
            {invoice.store.address}<br/>
            電話: {invoice.store.phone}
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-4 border-b border-gray-800">
          <div className="p-3 bg-gray-100 border-r border-gray-800 font-bold text-sm">
            請求先
          </div>
          <div className="p-3 border-r border-gray-800 col-span-3 text-sm">
            <strong>{invoice.customer.name}</strong><br/>
            {invoice.customer.address}<br/>
            電話: {invoice.customer.phone} | メール: {invoice.customer.email}
          </div>
        </div>
      </div>

      {/* Ledger-style Items Table */}
      <div className="mb-8">
        <h3 className="text-lg font-bold mb-4 bg-gray-800 text-white p-2 text-center">
          商品一覧
        </h3>
        
        <table className="w-full border-collapse border-2 border-gray-800">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-800 p-3 text-left font-bold text-sm w-12">行</th>
              <th className="border border-gray-800 p-3 text-left font-bold text-sm">商品名</th>
              <th className="border border-gray-800 p-3 text-center font-bold text-sm w-20">数量</th>
              <th className="border border-gray-800 p-3 text-right font-bold text-sm w-32">単価</th>
              <th className="border border-gray-800 p-3 text-right font-bold text-sm w-32">金額</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={index} className="even:bg-gray-50">
                <td className="border border-gray-800 p-3 text-center font-bold text-sm">
                  {String(index + 1).padStart(2, '0')}
                </td>
                <td className="border border-gray-800 p-3 text-sm">{item.name}</td>
                <td className="border border-gray-800 p-3 text-center text-sm font-bold">{item.quantity}</td>
                <td className="border border-gray-800 p-3 text-right text-sm">¥{item.price.toLocaleString()}</td>
                <td className="border border-gray-800 p-3 text-right text-sm font-bold">¥{(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            ))}
            
            {/* Empty rows for ledger look */}
            {Array.from({ length: Math.max(0, 5 - invoice.items.length) }, (_, i) => (
              <tr key={`empty-${i}`}>
                <td className="border border-gray-800 p-3 text-center text-sm text-gray-400">
                  {String(invoice.items.length + i + 1).padStart(2, '0')}
                </td>
                <td className="border border-gray-800 p-3"></td>
                <td className="border border-gray-800 p-3"></td>
                <td className="border border-gray-800 p-3"></td>
                <td className="border border-gray-800 p-3"></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Ledger-style Summary */}
      <div className="flex justify-end">
        <div className="w-96">
          <table className="w-full border-2 border-gray-800">
            <tbody>
              <tr className="bg-gray-100">
                <td className="border border-gray-800 p-3 font-bold text-sm w-1/2">小計</td>
                <td className="border border-gray-800 p-3 text-right text-sm">¥{invoice.subtotal.toLocaleString()}</td>
              </tr>
              <tr className="bg-gray-100">
                <td className="border border-gray-800 p-3 font-bold text-sm">消費税</td>
                <td className="border border-gray-800 p-3 text-right text-sm">¥{invoice.tax.toLocaleString()}</td>
              </tr>
              <tr className="bg-gray-800 text-white">
                <td className="border border-gray-800 p-4 font-bold text-lg">合計金額</td>
                <td className="border border-gray-800 p-4 text-right font-bold text-lg">¥{invoice.total.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Ledger Footer */}
      <div className="mt-12 border-t-2 border-gray-800 pt-4">
        {/* <div className="grid grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-sm font-bold mb-2">作成者:</p>
            <div className="border-b border-gray-800 mb-2 h-8"></div>
            <p className="text-xs">署名</p>
          </div>
          <div>
            <p className="text-sm font-bold mb-2">承認者:</p>
            <div className="border-b border-gray-800 mb-2 h-8"></div>
            <p className="text-xs">署名</p>
          </div>
          <div>
            <p className="text-sm font-bold mb-2">受領者:</p>
            <div className="border-b border-gray-800 mb-2 h-8"></div>
            <p className="text-xs">署名・日付</p>
          </div>
        </div> */}
        
        <div className="text-center mt-8">
          <p className="text-xs border border-gray-800 p-2 inline-block">
            お支払いありがとうございます
          </p>
        </div>
      </div>
    </div>
  )
}