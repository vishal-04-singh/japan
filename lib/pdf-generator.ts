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

    // Force an A4-friendly width for consistent capture
    clonedElement.style.boxSizing = "border-box"
    clonedElement.style.width = "794px" // ~210mm at 96dpi

    // Inject a capture-safe stylesheet to strip pseudo-elements, gradients, and artifacts
    const captureReset = document.createElement("style")
    captureReset.textContent = `
      *, *::before, *::after {
        box-shadow: none !important;
        text-shadow: none !important;
        outline: none !important;
        filter: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      *::before, *::after {
        content: none !important;
        background: none !important;
        background-image: none !important;
        border-image: none !important;
        mask-image: none !important;
        -webkit-mask-image: none !important;
      }
      /* Allow grayscale colors but avoid OKLCH parsing issues */
      * {
        /* Don't force colors - let the templates control their styling */
      }
      [data-hide-for-pdf="true"] { display: none !important; }
    `
    clonedElement.prepend(captureReset)

    // Create a temporary container
    const tempContainer = document.createElement("div")
    tempContainer.style.position = "absolute"
    tempContainer.style.left = "-9999px"
    tempContainer.style.top = "0"
    tempContainer.appendChild(clonedElement)
    document.body.appendChild(tempContainer)

    // Inline computed RGB styles and strip unsupported/artefact-prone properties
    const inlineComputedStyles = (node: HTMLElement) => {
      const cs = window.getComputedStyle(node)

      // Colors we want to inline as computed values (RGB)
      const colorProps = [
        "color",
        "backgroundColor",
        "borderTopColor",
        "borderRightColor",
        "borderBottomColor",
        "borderLeftColor",
        "outlineColor",
        "textDecorationColor",
        "fill",
        "stroke",
        "caretColor",
        "accentColor",
      ] as const

      colorProps.forEach((prop) => {
        const raw = cs.getPropertyValue(prop as any)
        const normalized = normalizeColorString(raw) || raw
        if (normalized) node.style.setProperty(prop as any, normalized, "important")
      })

      // Force 'background' to be just the normalized backgroundColor
      const bgc = normalizeColorString(cs.backgroundColor) || cs.backgroundColor
      if (bgc) {
        node.style.setProperty("background", bgc, "important")
      }

      // Strip gradient/mask/shadow/outlines that can reintroduce oklch internally
      node.style.setProperty("backgroundImage", "none", "important")
      node.style.setProperty("maskImage", "none", "important")
      // @ts-ignore
      node.style.setProperty("-webkit-mask-image", "none", "important")
      node.style.setProperty("boxShadow", "none", "important")
      node.style.setProperty("textShadow", "none", "important")
      node.style.setProperty("outline", "none", "important")
      node.style.setProperty("filter", "none", "important")
      // @ts-ignore
      node.style.setProperty("-webkit-backdrop-filter", "none", "important")
      node.style.setProperty("backdropFilter", "none", "important")
      node.style.setProperty("borderImage", "none", "important")

      // Flatten corners to avoid “light corner boxes”
      node.style.setProperty("borderRadius", "0", "important")

      // Explicitly reconstruct border shorthands with normalized rgb colors
      const setBorderSide = (side: "Top" | "Right" | "Bottom" | "Left") => {
        const w = cs.getPropertyValue(`border${side}Width`)
        const st = cs.getPropertyValue(`border${side}Style`)
        const cRaw = cs.getPropertyValue(`border${side}Color`)
        const c = normalizeColorString(cRaw) || cRaw
        // Keep only visible borders
        if (st && st !== "none" && w && w !== "0px") {
          node.style.setProperty(`border-${side.toLowerCase()}`, `${w} ${st} ${c}`, "important")
        } else {
          node.style.setProperty(`border-${side.toLowerCase()}`, "0 solid transparent", "important")
        }
      }
      setBorderSide("Top")
      setBorderSide("Right")
      setBorderSide("Bottom")
      setBorderSide("Left")

      // Typography for clarity
      node.style.setProperty("fontKerning", "normal")
      node.style.setProperty("fontVariantLigatures", "none")

      // Ensure <img> is CORS-safe
      if (node.tagName === "IMG") {
        ;(node as HTMLImageElement).crossOrigin = "anonymous"
      }

      Array.from(node.children).forEach((child) => inlineComputedStyles(child as HTMLElement))
    }

    console.log("[PDF] Inlining computed styles and stripping gradients/shadows...")
    
    // Add a comprehensive PDF-safe stylesheet before processing
    const pdfSafeStyles = document.createElement("style")
    pdfSafeStyles.textContent = `
      /* PDF-safe color overrides - preserve template styling */
      .invoice-container, [data-invoice-root] {
        background: white !important;
      }
      /* Preserve grayscale colors for better template rendering */
      .bg-gray-800 { background-color: rgb(31, 41, 55) !important; }
      .bg-gray-200 { background-color: rgb(229, 231, 235) !important; }
      .bg-gray-100 { background-color: rgb(243, 244, 246) !important; }
      .bg-gray-50 { background-color: rgb(249, 250, 251) !important; }
      .border-gray-800 { border-color: rgb(31, 41, 55) !important; }
      .text-white { color: white !important; }
      .text-black { color: black !important; }
      /* Convert any remaining bg-black to gray-800 for better contrast */
      .bg-black { background-color: rgb(31, 41, 55) !important; }
      .border-black { border-color: rgb(31, 41, 55) !important; }
      /* Better font rendering for Japanese text */
      * {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", sans-serif !important;
        -webkit-font-smoothing: antialiased !important;
        -moz-osx-font-smoothing: grayscale !important;
      }
      /* Remove any CSS custom properties that might contain OKLCH */
      * {
        --tw-bg-opacity: 1 !important;
        --tw-text-opacity: 1 !important;
        --tw-border-opacity: 1 !important;
      }
    `
    clonedElement.prepend(pdfSafeStyles)
    
    inlineComputedStyles(clonedElement)

    console.log("[PDF] Waiting for images...")

    // Wait for all images to load
    const images = clonedElement.getElementsByTagName("img")
    const imagePromises = Array.from(images).map((img: HTMLImageElement) => {
      if (img.complete) return Promise.resolve()
      return new Promise<void>((resolve) => {
        img.crossOrigin = "anonymous"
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

    const canvas = await html2canvas(clonedElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      logging: false,
      windowWidth: clonedElement.offsetWidth || undefined,
      // Ensure we don't accidentally capture buttons/inputs
      ignoreElements: (el) =>
        el.classList?.contains("print:hidden") || ["BUTTON", "INPUT", "SELECT", "TEXTAREA"].includes(el.tagName),
    })

    // Clean up temporary container
    document.body.removeChild(tempContainer)

    console.log("[PDF] Canvas captured, converting to image...")
    const imgData = canvas.toDataURL("image/png", 1.0)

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

    // Calculate dimensions to fit A4 width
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

export async function downloadInvoicePDFBySelector(selector = '[data-invoice-root="true"]', filename = "invoice.pdf") {
  if (typeof window === "undefined") return

  // Wait for web fonts so text renders crisply in the canvas/PDF
  try {
    // @ts-ignore - fonts may not exist in some environments
    await document.fonts?.ready
  } catch (_) {
    // ignore if not supported
  }

  const el = document.querySelector(selector) as HTMLElement | null
  if (!el) {
    console.error("[PDF] Target element not found for selector:", selector)
    throw new Error("Target element not found")
  }

  // Ensure an id exists so we can reuse the existing generator
  let assignedId: string | null = null
  if (!el.id) {
    assignedId = `invoice-capture-${Date.now()}`
    el.id = assignedId
  }

  try {
    await generateInvoicePDF(el.id, filename)
  } finally {
    if (assignedId) el.removeAttribute("id")
  }
}

// Generate a PDF and return it as a Blob (without triggering a save)
export async function generateInvoicePDFBlob(elementId: string) {
  // We'll reuse much of generateInvoicePDF but stop before save
  // To avoid duplicating the entire logic, call generateInvoicePDF but adapt by creating PDF object here.
  // For simplicity, we'll mimic generateInvoicePDF but return the blob.
  const html2canvas = (await import("html2canvas")).default
  const jsPDF = (await import("jspdf")).default

  const element = document.getElementById(elementId)
  if (!element) throw new Error("Invoice element not found")

  const clonedElement = element.cloneNode(true) as HTMLElement
  clonedElement.style.boxSizing = "border-box"
  clonedElement.style.width = "794px"

  const captureReset = document.createElement("style")
  captureReset.textContent = `
    *, *::before, *::after { 
      box-shadow: none !important; 
      text-shadow: none !important; 
      outline: none !important;
      filter: none !important;
    }
    /* Force all colors to RGB to avoid OKLCH parsing issues */
    * {
      color: rgb(0, 0, 0) !important;
      background-color: rgb(255, 255, 255) !important;
      border-color: rgb(0, 0, 0) !important;
    }
    [data-hide-for-pdf="true"] { display: none !important; }
  `
  clonedElement.prepend(captureReset)

  const tempContainer = document.createElement("div")
  tempContainer.style.position = "absolute"
  tempContainer.style.left = "-9999px"
  tempContainer.style.top = "0"
  tempContainer.appendChild(clonedElement)
  document.body.appendChild(tempContainer)

  // Wait fonts
  try {
    // @ts-ignore
    await document.fonts?.ready
  } catch {}

  const canvas = await html2canvas(clonedElement, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: "#ffffff",
    logging: false,
    windowWidth: clonedElement.offsetWidth || undefined,
    ignoreElements: (el) => el.classList?.contains("print:hidden") || ["BUTTON", "INPUT", "SELECT", "TEXTAREA"].includes(el.tagName),
  })

  document.body.removeChild(tempContainer)

  const imgData = canvas.toDataURL("image/png", 1.0)

  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
  const img = new Image()
  img.src = imgData
  await new Promise((r) => (img.onload = r))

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

  // return blob
  const arrayBuf = pdf.output('arraybuffer')
  return new Blob([arrayBuf], { type: 'application/pdf' })
}

// Helper functions to convert OKLCH to sRGB and normalize color strings for html2canvas
function clamp01(x: number) {
  return Math.min(1, Math.max(0, x))
}

function srgbEncode(x: number) {
  x = clamp01(x)
  return x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055
}

function to255(x: number) {
  return Math.round(clamp01(x) * 255)
}

function parseHueToRadians(h: string) {
  const v = Number.parseFloat(h)
  if (Number.isNaN(v)) return 0
  if (h.endsWith("rad")) return v
  if (h.endsWith("turn")) return v * 2 * Math.PI
  if (h.endsWith("grad")) return (v / 400) * 2 * Math.PI
  // default deg or unitless assume degrees
  return (v * Math.PI) / 180
}

// Convert oklch(L C h / a?) to rgb(...) or rgba(...)
function oklchToRgbString(oklch: string) {
  try {
    const m = oklch
      .replace(/\s+/g, " ")
      .match(/oklch\(\s*([0-9.]+%?|[0-9.]+)\s+([0-9.]+%?|[0-9.]+)\s+([^)/]+?)(?:\s*\/\s*([0-9.]+%?|[0-9.]+))?\s*\)/i)
    if (!m) return oklch

    let L = Number.parseFloat(m[1])
    const Craw = m[2]
    const hRaw = m[3].trim()
    const A = m[4]

    // Normalize L (supports %)
    if (typeof m[1] === "string" && m[1].endsWith("%")) L = L / 100

    // Normalize C (supports % fallback to [0..1] scale)
    let C = Number.parseFloat(Craw)
    if (typeof Craw === "string" && Craw.endsWith("%")) C = C / 100

    const h = parseHueToRadians(hRaw)

    // oklch -> oklab
    const a = Math.cos(h) * C
    const b = Math.sin(h) * C

    // oklab -> linear sRGB
    const l = L + 0.3963377774 * a + 0.2158037573 * b
    const m2 = L - 0.1055613458 * a - 0.0638541728 * b
    const s = L - 0.0894841775 * a - 1.291485548 * b

    const l3 = l * l * l
    const m3 = m2 * m2 * m2
    const s3 = s * s * s

    const rLin = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3
    const gLin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3
    const bLin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3

    const r = to255(srgbEncode(rLin))
    const g = to255(srgbEncode(gLin))
    const bb = to255(srgbEncode(bLin))

    if (A) {
      let aNum = Number.parseFloat(A)
      if (A.endsWith("%")) aNum = aNum / 100
      return `rgba(${r}, ${g}, ${bb}, ${clamp01(aNum)})`
    }
    return `rgb(${r}, ${g}, ${bb})`
  } catch {
    return oklch
  }
}

// Replace any oklch(...) occurrences inside a value string
function normalizeColorString(val: string | null): string | null {
  if (!val) return val
  
  // Handle OKLCH colors
  if (val.includes("oklch(")) {
    try {
      return val.replace(/oklch\([^)]+\)/gi, (match) => {
        const converted = oklchToRgbString(match)
        // If conversion failed, return a safe fallback
        return converted === match ? "rgb(0, 0, 0)" : converted
      })
    } catch (error) {
      console.warn("[PDF] OKLCH conversion failed for:", val, error)
      // Return a safe fallback color
      return val.includes("background") ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)"
    }
  }
  
  // Handle other modern color functions that might cause issues
  if (val.includes("hsl(") || val.includes("lab(") || val.includes("lch(")) {
    try {
      // For other color spaces, try to extract and convert or use fallbacks
      if (val.includes("background")) return "rgb(255, 255, 255)"
      return "rgb(0, 0, 0)"
    } catch {
      return val.includes("background") ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)"
    }
  }
  
  return val
}
