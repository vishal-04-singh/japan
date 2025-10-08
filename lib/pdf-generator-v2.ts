import { jsPDF } from "jspdf"
import html2canvas from "html2canvas"

type Opts = {
  selector?: string
  filename?: string
  scale?: number
}

function inlineComputedStyles(original: HTMLElement, clone: HTMLElement) {
  const oStyle = getComputedStyle(original)
  const set = (prop: keyof CSSStyleDeclaration, value?: string) => {
    try {
      if (value) (clone.style as any)[prop] = value
    } catch {}
  }

  // Force explicit sizing for stable layout
  set("width", original.offsetWidth ? original.offsetWidth + "px" : "")
  set("height", original.offsetHeight ? original.offsetHeight + "px" : "")

  // Typography + layout
  set("fontFamily", oStyle.fontFamily)
  set("fontSize", oStyle.fontSize)
  set("fontWeight", oStyle.fontWeight as any)
  set("lineHeight", oStyle.lineHeight)
  set("letterSpacing", oStyle.letterSpacing)
  set("color", oStyle.color)
  set("textAlign", oStyle.textAlign as any)
  set("backgroundColor", oStyle.backgroundColor)

  // Borders (keep solid), remove outlines/rounded corners later
  set("borderTopColor", oStyle.borderTopColor)
  set("borderRightColor", oStyle.borderRightColor)
  set("borderBottomColor", oStyle.borderBottomColor)
  set("borderLeftColor", oStyle.borderLeftColor)
  set("borderTopWidth", oStyle.borderTopWidth)
  set("borderRightWidth", oStyle.borderRightWidth)
  set("borderBottomWidth", oStyle.borderBottomWidth)
  set("borderLeftWidth", oStyle.borderLeftWidth)
  set("borderTopStyle", oStyle.borderTopStyle)
  set("borderRightStyle", oStyle.borderRightStyle)
  set("borderBottomStyle", oStyle.borderBottomStyle)
  set("borderLeftStyle", oStyle.borderLeftStyle)

  // Strip problematic visual effects
  set("boxShadow", "none")
  set("textShadow", "none")
  set("outline", "none")
  set("filter", "none")
  set("backdropFilter", "none")
  set("borderRadius", "0")

  // Background images/gradients (browser returns rgb-based computed value)
  const bgImg = oStyle.backgroundImage
  if (bgImg && bgImg !== "none") {
    set("backgroundImage", bgImg)
    set("backgroundSize", oStyle.backgroundSize)
    set("backgroundPosition", oStyle.backgroundPosition)
    set("backgroundRepeat", oStyle.backgroundRepeat)
  }

  // Ensure <img> is CORS-safe
  if (clone.tagName === "IMG") {
    const img = clone as HTMLImageElement
    img.crossOrigin = "anonymous"
  }

  const oChildren = Array.from(original.children) as HTMLElement[]
  const cChildren = Array.from(clone.children) as HTMLElement[]
  for (let i = 0; i < oChildren.length; i++) {
    inlineComputedStyles(oChildren[i], cChildren[i] as HTMLElement)
  }
}

function waitForImages(root: HTMLElement) {
  const imgs = Array.from(root.querySelectorAll("img"))
  return Promise.all(
    imgs.map(
      (img) =>
        new Promise<void>((resolve) => {
          img.crossOrigin = "anonymous"
          if (img.complete && img.naturalWidth > 0) return resolve()
          img.onload = () => resolve()
          img.onerror = () => resolve()
        }),
    ),
  )
}

async function waitForFonts() {
  // @ts-ignore
  if (document.fonts?.ready) {
    try {
      // @ts-ignore
      await document.fonts.ready
    } catch {}
  }
}

export async function downloadInvoicePDFBySelector(opts: Opts = {}) {
  const { selector = '[data-invoice-root="true"]', filename = "invoice.pdf", scale = 2 } = opts
  const original = document.querySelector(selector) as HTMLElement | null
  if (!original) throw new Error(`Invoice root not found for selector: ${selector}`)

  // Clone + inline computed RGB styles to avoid oklch parsing
  const clone = original.cloneNode(true) as HTMLElement
  inlineComputedStyles(original, clone)

  // Capture-only CSS to remove artifacts and hide UI controls
  const style = document.createElement("style")
  style.textContent = `
    * { box-shadow: none !important; text-shadow: none !important; outline: none !important; }
    [data-hide-for-pdf="true"] { display: none !important; }
  `
  clone.prepend(style)

  // Offscreen wrapper
  const wrapper = document.createElement("div")
  wrapper.style.position = "fixed"
  wrapper.style.left = "-10000px"
  wrapper.style.top = "0"
  wrapper.style.background = "#ffffff"
  wrapper.style.padding = "0"
  wrapper.style.margin = "0"
  wrapper.appendChild(clone)
  document.body.appendChild(wrapper)

  try {
    await waitForFonts()
    await waitForImages(clone)

    const canvas = await html2canvas(clone, {
      backgroundColor: "#ffffff",
      scale,
      useCORS: true,
      allowTaint: true,
      logging: false,
    })

    const imgData = canvas.toDataURL("image/jpeg", 0.95)
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()

    const imgWidth = pageWidth
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    if (imgHeight <= pageHeight) {
      pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, imgHeight)
    } else {
      // Multipage render by shifting y
      let y = 0
      while (y < imgHeight) {
        pdf.addImage(imgData, "JPEG", 0, -y, imgWidth, imgHeight)
        y += pageHeight
        if (y < imgHeight) pdf.addPage()
      }
    }

    pdf.save(filename)
  } finally {
    document.body.removeChild(wrapper)
  }
}
