import type { Store } from "@/lib/types"

export const stores: Store[] = [
  {
    id: "store001",
    companyName: "ソフマップ なんば店",
    logo: "./logos/1.svg",
    address: "3 Chome-6-18 Nipponbashi, Naniwa Ward, Osaka, 556-0005, Japan",
    phone: "+81 0077789888",
    invoiceConfig: {
      prefix: "",
      templateStyle: "minimalist",
      storeName: "Sofmap Namba",
      templateName: "Minimalist Clean",
    },
  },
  {
    id: "store002",
    companyName: "パソコン工房 秋葉原本店",
    logo: "./logos/2.svg",
    address: "Japan, 〒101-0021 Tokyo, Chiyoda City, Sotokanda, 3 Chome−14−10 秋葉原HFビル 1F",
    phone: "+81352097330",
    invoiceConfig: {
      prefix: "",
      templateStyle: "simple",
      storeName: "Simple Store",
      templateName: "Simple Clean",
    },
  },
  
  
  
]


  // 