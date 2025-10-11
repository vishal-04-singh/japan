"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Download } from "lucide-react"
import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"
import { downloadInvoicePDFBySelector, generateInvoicePDFBlob } from "@/lib/pdf-generator"
import { generateSafePDF } from "@/lib/pdf-generator-safe"
import { MinimalistTemplate } from "./invoice-templates/minimalist-template"
import { ModernTemplate } from "./invoice-templates/modern-template"
import { TechTemplate } from "./invoice-templates/tech-template"
import { CorporateTemplate } from "./invoice-templates/corporate-template"
import { CreativeTemplate } from "./invoice-templates/creative-template"
import { ClassicTemplate } from "./invoice-templates/classic-template"
import { PremiumTemplate } from "./invoice-templates/premium-template"
import { StrictTemplate } from "./invoice-templates/strict-template"
import { VintageTemplate } from "./invoice-templates/vintage-template"
import { GridTemplate } from "./invoice-templates/grid-template"
import { DotMatrixTemplate } from "./invoice-templates/dotmatrix-template"
import { LedgerTemplate } from "./invoice-templates/ledger-template"
import { ReceiptTemplate } from "./invoice-templates/receipt-template"
import { FormTemplate } from "./invoice-templates/form-template"
import { SimpleTemplate } from "./invoice-templates/simple-template"
import { New6Template } from "./invoice-templates/new2-template"
import { New7Template } from "./invoice-templates/new7-template"
import { New8Template } from "./invoice-templates/new8-template"

interface InvoicePreviewProps {
  invoice: Invoice
  language: Language
}

export function InvoicePreview({ invoice, language }: InvoicePreviewProps) {
  const t = translations[language]
  const [generating, setGenerating] = useState(false)
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null)
  const [pdfGenerated, setPdfGenerated] = useState(false)

  // Reset PDF state when invoice changes
  useEffect(() => {
    setPdfGenerated(false)
    setPdfBlob(null)
    setGenerating(false)
  }, [invoice.invoiceNumber])

  const handleDownload = async () => {
    if (pdfBlob) {
      const url = URL.createObjectURL(pdfBlob)
      const a = document.createElement('a')
      a.href = url
      a.download = `invoice-${invoice.invoiceNumber}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } else {
      try {
        const filename = `invoice-${invoice.invoiceNumber}.pdf`
        await downloadInvoicePDFBySelector('[data-invoice-root="true"]', filename)
      } catch (error) {
        console.error("Download error:", error)
        
        // Try the safe PDF generator as fallback
        try {
          console.log("Trying safe PDF generator as fallback...")
          const el = document.querySelector('[data-invoice-root="true"]') as HTMLElement | null
          if (el && !el.id) {
            el.id = `invoice-capture-${Date.now()}`
          }
          await generateSafePDF(el?.id || '', `invoice-${invoice.invoiceNumber}.pdf`)
        } catch (safeError) {
          console.error("Safe PDF generation also failed:", safeError)
          alert(`Failed to generate PDF: ${error instanceof Error ? error.message : "Unknown error"}. Please try refreshing the page.`)
        }
      }
    }
  }

  const handleGenerate = async () => {
    setGenerating(true)
    setPdfGenerated(false)
    try {
      // Ensure the invoice root has an id for generation
      const el = document.querySelector('[data-invoice-root="true"]') as HTMLElement | null
      let assignedId: string | null = null
      if (el && !el.id) {
        assignedId = `invoice-capture-${Date.now()}`
        el.id = assignedId
      }
      const blob = await generateInvoicePDFBlob((el && el.id) || assignedId || '')
      setPdfBlob(blob)
      setPdfGenerated(true) // Mark as successfully generated
    } catch (err) {
      console.error('Generate error', err)
      
      // Show error but don't completely fail - user can still try download which has fallback
      if (err instanceof Error && err.message.includes("oklch")) {
        alert("PDF generation encountered color parsing issues. The download button will use a safe fallback method.")
        setPdfGenerated(true) // Still show download button for fallback
      } else {
        alert(`Failed to generate PDF: ${err instanceof Error ? err.message : String(err)}. You can still try the download button.`)
        setPdfGenerated(true) // Still show download button for fallback
      }
    } finally {
      setGenerating(false)
    }
  }

  const handlePrintPDF = () => {
    window.print()
  }

  const renderTemplate = () => {
    const templateStyle = invoice.store.invoiceConfig.templateStyle

    const templateProps = { invoice, language }

    switch (templateStyle) {
      case "minimalist":
        return <MinimalistTemplate {...templateProps} />
      case "modern":
        return <ModernTemplate {...templateProps} />
      case "tech":
        return <TechTemplate {...templateProps} />
      case "corporate":
        return <CorporateTemplate {...templateProps} />
      case "creative":
        return <CreativeTemplate {...templateProps} />
      case "classic":
        return <ClassicTemplate {...templateProps} />
      case "premium":
        return <PremiumTemplate {...templateProps} />
      case "strict":
        return <StrictTemplate {...templateProps} />
      case "vintage":
        return <VintageTemplate {...templateProps} />
      case "grid":
        return <GridTemplate {...templateProps} />
      case "dotmatrix":
        return <DotMatrixTemplate {...templateProps} />
      case "ledger":
        return <LedgerTemplate {...templateProps} />
      case "simple":
        return <SimpleTemplate {...templateProps} />
      case "receipt":
        return <ReceiptTemplate {...templateProps} />
      case "form":
        return <FormTemplate {...templateProps} />
      case "new2":
        return <New6Template {...templateProps} />
      case "new7":
        return <New7Template {...templateProps} />
      case "new8":
        return <New8Template {...templateProps} />  
      default:
        return <MinimalistTemplate {...templateProps} />
    }
  }

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2 print:hidden">
        <Button onClick={handleGenerate} size="lg" variant="outline" disabled={generating}>
          {generating ? 'Generating...' : 'Generate PDF'}
        </Button>
        {pdfGenerated && (
          <Button onClick={handleDownload} size="lg" variant="default">
            <Download className="h-4 w-4 mr-2" />
            {t.download || "Download PDF (A4)"}
          </Button>
        )}
      </div>

      <div id="invoice-content" data-invoice-root="true">
        {renderTemplate()}
      </div>
    </div>
  )
}
