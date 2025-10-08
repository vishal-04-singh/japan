// Alternative PDF generator that forces safe colors
export async function generateSafePDF(elementId: string, filename: string) {
  try {
    console.log("[PDF] Starting safe PDF generation...")

    const html2canvas = (await import("html2canvas")).default
    const jsPDF = (await import("jspdf")).default

    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error("Invoice element not found")
    }

    // Clone and prepare element
    const clonedElement = element.cloneNode(true) as HTMLElement
    clonedElement.style.boxSizing = "border-box"
    clonedElement.style.width = "794px"

    // Apply PDF-safe styles with forced RGB colors
    const safeStyles = document.createElement("style")
    safeStyles.textContent = `
      /* Force safe RGB colors but preserve template styling */
      * {
        box-shadow: none !important;
        text-shadow: none !important;
        filter: none !important;
        backdrop-filter: none !important;
        background-image: none !important;
        border-radius: 0 !important;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif !important;
      }
      /* Preserve template colors with safe RGB values */
      .bg-gray-800 { background-color: rgb(31, 41, 55) !important; }
      .bg-gray-200 { background-color: rgb(229, 231, 235) !important; }
      .bg-gray-100 { background-color: rgb(243, 244, 246) !important; }
      .bg-gray-50 { background-color: rgb(249, 250, 251) !important; }
      .border-gray-800 { border-color: rgb(31, 41, 55) !important; }
      .text-white { color: white !important; }
      .text-black { color: black !important; }
      .bg-black { background-color: rgb(31, 41, 55) !important; }
      .border-black { border-color: rgb(31, 41, 55) !important; }
      /* Hide interactive elements */
      button, input, select, textarea { display: none !important; }
      [data-hide-for-pdf="true"] { display: none !important; }
      .print\\:hidden { display: none !important; }
    `
    clonedElement.prepend(safeStyles)

    // Create temporary container
    const tempContainer = document.createElement("div")
    tempContainer.style.position = "absolute"
    tempContainer.style.left = "-9999px"
    tempContainer.style.top = "0"
    tempContainer.appendChild(clonedElement)
    document.body.appendChild(tempContainer)

    try {
      // Wait for fonts
      await document.fonts?.ready
    } catch {}

    // Capture with html2canvas
    const canvas = await html2canvas(clonedElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      logging: false,
      ignoreElements: (el) => ["BUTTON", "INPUT", "SELECT", "TEXTAREA"].includes(el.tagName),
    })

    // Clean up
    document.body.removeChild(tempContainer)

    // Create PDF
    const imgData = canvas.toDataURL("image/png", 1.0)
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })

    const img = new Image()
    img.src = imgData
    await new Promise((resolve) => (img.onload = resolve))

    const a4Width = 210
    const a4Height = 297
    const imgWidth = a4Width
    const imgHeight = (img.height * a4Width) / img.width

    if (imgHeight <= a4Height) {
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)
    } else {
      let heightLeft = imgHeight
      let position = 0
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
      heightLeft -= a4Height
      while (heightLeft > 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
        heightLeft -= a4Height
      }
    }

    pdf.save(filename)
    return true
  } catch (error) {
    console.error("[PDF] Safe PDF generation failed:", error)
    throw error
  }
}