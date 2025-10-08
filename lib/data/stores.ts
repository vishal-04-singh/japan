import type { Store } from "@/lib/types"

export const stores: Store[] = [
  {
    id: "store011",
    companyName: "ドスパラ名古屋・大須店",
    logo: "./logos/1.svg",
    address: "Japan, 〒460-0011 Aichi, Nagoya, Naka Ward, Osu, 3 Chome−19−15 大須ビル サードウェーブ",
    phone: "+81522430391",
    invoiceConfig: {
      prefix: "",
      templateStyle: "strict",
      storeName: "Dosupara Nagoya Osu shop",
      templateName: "Strict Black & White",
    },
  },
  {
    id: "store012",
    companyName: "イオシス 名古屋大須店",
    logo: "./logos/2.svg",
    address: "Japan, 〒460-0011 Aichi, Nagoya, Naka Ward, Osu, 3 Chome−30−60 Osu301, 1F",
    phone: "+81528570096",
    invoiceConfig: {
      prefix: "",
      templateStyle: "vintage",
      storeName: "Iosys Nagoya Osu shop",
      templateName: "Vintage Newspaper Style",
    },
  },
  {
    id: "store013",
    companyName: "ビックカメラ 名古屋JRゲートタワー店",
    logo: "./logos/3.png",
    address: "Japan, 〒450-6610 Aichi, Nagoya, Nakamura Ward, Meieki, 1 Chome−1−3 JR Gate Tower, ９階～１０階",
    phone: "+81525691111",
    invoiceConfig: {
      prefix: "",
      templateStyle: "grid",
      storeName: "BicCamera Nagoya JR GATE TOWER Store",
      templateName: "Professional Grid Layout",
    },
  },
  
  {
    id: "store015",
    companyName: "パソコン工房 グッドウィル 名古屋大須店",
    logo: "./logos/5.png",
    address: "Japan, 〒460-0011 Aichi, Nagoya, Naka Ward, Osu, 3 Chome−10−35 MultinaBox 1F",
    phone: "+81522499888",
    invoiceConfig: {
      prefix: "",
      templateStyle: "ledger",
      storeName: "Pasocom Kobo Goodwill Nagoya Osu",
      templateName: "Professional Ledger Style",
    },
  },
  {
    id: "store016",
    companyName: "じゃんぱら 名古屋大須店",
    logo: "./logos/6.png",
    address: "3 Chome-23-17 Osu, Naka Ward, Nagoya, Aichi 460-0011, Japan",
    phone: "+81522517123",
    invoiceConfig: {
      prefix: "",
      templateStyle: "receipt",
      storeName: "Janpara",
      templateName: "Receipt Style Format",
    },
  },
  
]
