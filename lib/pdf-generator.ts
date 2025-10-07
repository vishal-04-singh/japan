export async function generateInvoicePDF(elementId: string, filename: string) {
  try {
    console.log("[PDF] Starting PDF generation...")
    
    // Dynamic import to avoid SSR issues
    const html2canvas = (await import("html2canvas")).default
    const jsPDF = (await import("jspdf")).default

    const element = document.getElementById(elementId)
    if (!element) {
      console.error("[PDF] Invoice element not found with id:", elementId)
      throw new Error("Invoice element not found")
    }

    console.log("[PDF] Element found, cloning for PDF generation...")

    // Clone the element to avoid modifying the original
    const clonedElement = element.cloneNode(true) as HTMLElement
    
    // Create a temporary container
    const tempContainer = document.createElement('div')
    tempContainer.style.position = 'absolute'
    tempContainer.style.left = '-9999px'
    tempContainer.style.top = '0'
    tempContainer.appendChild(clonedElement)
    document.body.appendChild(tempContainer)

    // Convert oklch colors to rgb in the cloned element
    const convertOklchToRgb = (element: HTMLElement) => {
      const computedStyle = window.getComputedStyle(element)
      
      // Convert all oklch colors in inline styles and computed styles
      const properties = ['color', 'backgroundColor', 'borderColor', 'fill', 'stroke']
      properties.forEach(prop => {
        const value = computedStyle.getPropertyValue(prop)
        if (value && value.includes('oklch')) {
          // Get the actual computed RGB value
          const tempDiv = document.createElement('div')
          tempDiv.style.cssText = `${prop}: ${value}`
          document.body.appendChild(tempDiv)
          const computedRgb = window.getComputedStyle(tempDiv).getPropertyValue(prop)
          document.body.removeChild(tempDiv)
          
          if (computedRgb && !computedRgb.includes('oklch')) {
            element.style.setProperty(prop, computedRgb, 'important')
          }
        }
      })
      
      // Recursively process children
      Array.from(element.children).forEach(child => {
        convertOklchToRgb(child as HTMLElement)
      })
    }

    console.log("[PDF] Converting colors...")
    convertOklchToRgb(clonedElement)

    console.log("[PDF] Waiting for images...")

    // Wait for all images to load
    const images = clonedElement.getElementsByTagName("img")
    const imagePromises = Array.from(images).map((img: HTMLImageElement) => {
      if (img.complete) return Promise.resolve()
      return new Promise<void>((resolve) => {
        img.onload = () => resolve()
        img.onerror = () => {
          console.warn("[PDF] Image failed to load:", img.src)
          resolve() // Continue even if image fails
        }
        // Timeout after 5 seconds
        setTimeout(() => resolve(), 5000)
      })
    })

    await Promise.all(imagePromises)
    console.log("[PDF] All images loaded, capturing canvas...")

    // A4 dimensions in mm
    const a4Width = 210
    const a4Height = 297

    // Use html2canvas with specific options to avoid unwanted visual artifacts
    const canvas = await html2canvas(clonedElement, {
      scale: 2, // High quality
      useCORS: true,
      allowTaint: true, // Changed to true to allow cross-origin images
      backgroundColor: "#ffffff",
      logging: true, // Enable logging for debugging
      ignoreElements: (element) => {
        // Ignore any elements that might cause issues
        return element.classList.contains('print:hidden') || 
               element.tagName === 'BUTTON' ||
               element.tagName === 'INPUT' ||
               element.tagName === 'SELECT' ||
               element.tagName === 'TEXTAREA'
      }
    })

    // Clean up temporary container
    document.body.removeChild(tempContainer)

    console.log("[PDF] Canvas captured, converting to image...")
    const imgData = canvas.toDataURL('image/png', 1.0)

    console.log("[PDF] Image captured successfully, creating PDF...")

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    })

    // Create an image to get dimensions
    const img = new Image()
    img.src = imgData

    await new Promise((resolve) => {
      img.onload = resolve
    })

    // Calculate dimensions to fit A4
    const imgWidth = a4Width
    const imgHeight = (img.height * a4Width) / img.width

    // Add image to PDF
    if (imgHeight <= a4Height) {
      // Fits on one page
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)
    } else {
      // Multiple pages needed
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

    console.log("[PDF] PDF generated successfully, downloading...")
    pdf.save(filename)
    console.log("[PDF] Download complete!")
    return true
  } catch (error) {
    console.error("[PDF] Error generating PDF:", error)
    // Clean up if there's an error
    const tempContainer = document.querySelector('div[style*="-9999px"]')
    if (tempContainer) {
      document.body.removeChild(tempContainer)
    }
    throw error
  }
}



