"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import type { Invoice } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"
import { generateInvoicePDF } from "@/lib/pdf-generator"
import { MinimalistTemplate } from "./invoice-templates/minimalist-template"
import { ModernTemplate } from "./invoice-templates/modern-template"
import { TechTemplate } from "./invoice-templates/tech-template"
import { CorporateTemplate } from "./invoice-templates/corporate-template"
import { CreativeTemplate } from "./invoice-templates/creative-template"
import { ClassicTemplate } from "./invoice-templates/classic-template"
import { PremiumTemplate } from "./invoice-templates/premium-template"

interface InvoicePreviewProps {
  invoice: Invoice
  language: Language
}

export function InvoicePreview({ invoice, language }: InvoicePreviewProps) {
  const t = translations[language]

  const handleDownload = async () => {
    try {
      console.log("Starting download...")
      await generateInvoicePDF("invoice-content", `invoice-${invoice.invoiceNumber}.pdf`)
      console.log("Download completed!")
    } catch (error) {
      console.error("Download error:", error)
      alert(`Failed to generate PDF: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const handleQuickDownload = async () => {
    try {
      const timestamp = new Date().toISOString().split('T')[0]
      const filename = `invoice-${invoice.invoiceNumber}-${timestamp}.pdf`
      console.log("Quick Download - Generating PDF:", filename)
      
      // Check if element exists before generating
      const element = document.getElementById("invoice-content")
      if (!element) {
        throw new Error("Invoice content not found. Please wait for the page to load completely.")
      }
      
      await generateInvoicePDF("invoice-content", filename)
      console.log("Quick Download - PDF generated successfully!")
      
      // Show success message
      alert("PDF downloaded successfully!")
    } catch (error) {
      console.error("Quick Download - Error:", error)
      alert(`Failed to generate PDF: ${error instanceof Error ? error.message : 'Unknown error'}. Please try again.`)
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
      default:
        return <MinimalistTemplate {...templateProps} />
    }
  }

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2 print:hidden">
        <Button onClick={handleDownload} size="lg" variant="outline">
          <Download className="h-4 w-4 mr-2" />
          {t.download}
        </Button>
        <Button onClick={handleQuickDownload} size="lg" variant="default" className="bg-green-600 hover:bg-green-700">
          <Download className="h-4 w-4 mr-2" />
          Quick Download PDF
        </Button>
        <Button onClick={handlePrintPDF} size="lg" variant="secondary">
          <Download className="h-4 w-4 mr-2" />
          Print to PDF
        </Button>
      </div>

      <div id="invoice-content">{renderTemplate()}</div>
    </div>
  )
}
