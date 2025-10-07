"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Trash2 } from "lucide-react"
import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"
import { cn } from "@/lib/utils"

interface InvoiceListProps {
  invoices: Invoice[]
  selectedInvoice: Invoice | null
  onSelect: (invoice: Invoice) => void
  onDelete: (invoiceNumber: string) => void
  language: Language
}

export function InvoiceList({ invoices, selectedInvoice, onSelect, onDelete, language }: InvoiceListProps) {
  const t = translations[language]

  if (invoices.length === 0) {
    return <div className="text-center py-8 text-muted-foreground text-sm">{t.selectOrCreate}</div>
  }

  return (
    <ScrollArea className="h-[600px]">
      <div className="space-y-2">
        {invoices.map((invoice) => (
          <div
            key={invoice.invoiceNumber}
            className={cn(
              "p-3 rounded-lg border cursor-pointer transition-colors hover:bg-accent",
              selectedInvoice?.invoiceNumber === invoice.invoiceNumber && "bg-accent border-primary",
            )}
            onClick={() => onSelect(invoice)}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{invoice.invoiceNumber}</p>
                <p className="text-xs text-muted-foreground truncate">{invoice.customer.name}</p>
                <p className="text-xs text-muted-foreground truncate">{invoice.store.companyName}</p>
                <p className="text-sm font-semibold mt-1">¥{invoice.total.toLocaleString()}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(invoice.invoiceNumber)
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
