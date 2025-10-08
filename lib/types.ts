export interface Customer {
  id: string
  name: string
  address: string
  phone: string
  email: string
}

export interface Store {
  id: string
  companyName: string
  logo: string
  address: string
  phone: string
  invoiceConfig: {
    prefix: string
    templateStyle: string
    storeName: string
    templateName: string
  }
}

export interface Item {
  id: string
  name: string
  price: number
  unit: string
  taxRate: number
}

export interface InvoiceItem {
  itemId: string
  quantity: number
  name?: string
  price?: number
  unit?: string
  taxRate?: number
}

export interface Invoice {
  _id?: string // MongoDB document ID
  invoiceNumber: string
  date: string
  store: Store
  customer: Customer
  items: Required<InvoiceItem>[]
  subtotal: number
  tax: number
  total: number
  createdAt?: string
  updatedAt?: string
}
