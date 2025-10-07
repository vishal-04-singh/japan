"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { InvoiceForm } from "@/components/invoice-form"
import { InvoicePreview } from "@/components/invoice-preview"
import { InvoiceList } from "@/components/invoice-list"
import { Languages } from "lucide-react"
import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

export function InvoiceGenerator() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [language, setLanguage] = useState<Language>("ja")

  const t = translations[language]

  const toggleLanguage = () => {
    setLanguage(language === "ja" ? "en" : "ja")
  }

  const handleCreateInvoice = (invoice: Invoice) => {
    setInvoices([...invoices, invoice])
    setSelectedInvoice(invoice)
    setIsCreating(false)
  }

  const handleSelectInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice)
    setIsCreating(false)
  }

  const handleDeleteInvoice = (invoiceNumber: string) => {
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
            <InvoiceList
              invoices={invoices}
              selectedInvoice={selectedInvoice}
              onSelect={handleSelectInvoice}
              onDelete={handleDeleteInvoice}
              language={language}
            />
          </Card>
        </div>

        <div className="lg:col-span-2">
          {isCreating ? (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">{t.createNewInvoice}</h2>
                <Button variant="outline" onClick={() => setIsCreating(false)}>
                  {t.cancel}
                </Button>
              </div>
              <InvoiceForm onSubmit={handleCreateInvoice} language={language} />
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
