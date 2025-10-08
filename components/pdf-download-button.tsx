"use client"

import { Button } from "@/components/ui/button"
import { downloadInvoicePDFBySelector } from "@/lib/pdf-generator"
import { useState } from "react"

type Props = {
  targetSelector?: string // defaults to [data-invoice-root="true"]
  filename?: string
  label?: string
}

export default function PdfDownloadButton({
  targetSelector,
  filename = "invoice.pdf",
  label = "Download PDF (A4)",
}: Props) {
  const [loading, setLoading] = useState(false)

  return (
    <Button
      onClick={async () => {
        setLoading(true)
        try {
          await downloadInvoicePDFBySelector(targetSelector, filename)
        } finally {
          setLoading(false)
        }
      }}
      variant="default"
      disabled={loading}
    >
      {loading ? "Preparing..." : label}
    </Button>
  )
}
