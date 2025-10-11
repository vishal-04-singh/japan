"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { InvoiceForm } from "@/components/invoice-form"
import { InvoicePreview } from "@/components/invoice-preview"
import { InvoiceList } from "@/components/invoice-list"
import { Languages } from "lucide-react"
import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"
import PdfDownloadButton from "@/components/pdf-download-button"
import { api } from "@/lib/api"

export function InvoiceGenerator() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [createKey, setCreateKey] = useState(0)
  const [language, setLanguage] = useState<Language>("ja")
  const [lastCreatedInvoice, setLastCreatedInvoice] = useState<Invoice | null>(null)
  const [loading, setLoading] = useState(true)

  const t = translations[language]

  // Load invoices from MongoDB on component mount
  useEffect(() => {
    const loadInvoices = async () => {
      try {
        const data = await api.getInvoices()
        setInvoices(data)
      } catch (error) {
        console.error('Failed to load invoices:', error)
      } finally {
        setLoading(false)
      }
    }
    loadInvoices()
  }, [])

  const toggleLanguage = () => {
    setLanguage(language === "ja" ? "en" : "ja")
  }

  const handleCreateInvoice = async (invoice: Invoice) => {
    try {
      const result = await api.createInvoice(invoice)
      if (result.success) {
        const savedInvoice = result.invoice
        setInvoices([savedInvoice, ...invoices])
        setSelectedInvoice(savedInvoice)
        setLastCreatedInvoice(savedInvoice)
        console.log('Invoice saved successfully')
      } else {
        console.error('Failed to save invoice:', result.error)
        // Still add to local state for user experience
        setInvoices([invoice, ...invoices])
        setSelectedInvoice(invoice)
        setLastCreatedInvoice(invoice)
      }
    } catch (error) {
      console.error('Save invoice error', error)
      // Still add to local state for user experience
      setInvoices([invoice, ...invoices])
      setSelectedInvoice(invoice)
      setLastCreatedInvoice(invoice)
    }
    setIsCreating(false)
  }

  const handleSelectInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setIsCreating(false)
  }

  const handleDeleteInvoice = async (invoiceNumber: string) => {
    const invoice = invoices.find(inv => inv.invoiceNumber === invoiceNumber)
    if (!invoice) return

    try {
      // MongoDB invoices have _id field, but our local invoices might not
      const invoiceId = (invoice as any)._id || invoice.invoiceNumber
      await api.deleteInvoice(invoiceId)
      console.log('Invoice deleted successfully')
    } catch (error) {
      console.error('Failed to delete invoice:', error)
    }

    // Update local state regardless of API result
    setInvoices(invoices.filter((inv) => inv.invoiceNumber !== invoiceNumber))
    if (selectedInvoice?.invoiceNumber === invoiceNumber) {
      setSelectedInvoice(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={toggleLanguage} variant="outline" size="sm">
          <Languages className="h-4 w-4 mr-2" />
          {language === "ja" ? "English" : "日本語"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">{t.invoiceList}</h2>
              <Button onClick={() => setIsCreating(true)} size="sm">
                {t.newInvoice}
              </Button>
            </div>
            {loading ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                Loading invoices...
              </div>
            ) : (
              <InvoiceList
                invoices={invoices}
                selectedInvoice={selectedInvoice}
                onSelect={handleSelectInvoice}
                onDelete={handleDeleteInvoice}
                language={language}
              />
            )}
          </Card>
        </div>

        <div className="lg:col-span-2">
          {isCreating ? (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">{t.createNewInvoice}</h2>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => { setIsCreating(false) }} variant="outline">
                    {t.cancel}
                  </Button>
                  <Button size="sm" onClick={() => setCreateKey((k) => k + 1)}>
                    {t.newInvoice}
                  </Button>
                </div>
              </div>
              <InvoiceForm onSubmit={handleCreateInvoice} language={language} resetKey={createKey} />

              {/* After creating an invoice, show Generate + Download controls */}
              {lastCreatedInvoice && (
                <div className="mt-4 flex gap-2 justify-end">
                  <PdfDownloadButton
                    filename={`invoice-${lastCreatedInvoice.invoiceNumber}-${lastCreatedInvoice.customer?.id || 'unknown'}.pdf`}
                  />
                  {/* Render a hidden/off-screen preview so the PDF generator can find the invoice DOM
                      (the generator looks for [data-invoice-root="true"]). Rendering off-screen keeps
                      the UI clean while allowing immediate downloads after creation. */}
                  <div aria-hidden style={{ position: "absolute", left: "-9999px", top: 0 }}>
                    <InvoicePreview invoice={lastCreatedInvoice} language={language} />
                  </div>
                </div>
              )}
            </Card>
          ) : selectedInvoice ? (
            <InvoicePreview invoice={selectedInvoice} language={language} />
          ) : (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">{t.selectOrCreate}</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
