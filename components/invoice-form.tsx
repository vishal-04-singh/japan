"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2 } from "lucide-react"
import { customers } from "@/lib/data/customers"
import { stores } from "@/lib/data/stores"
import { items } from "@/lib/data/items"
import type { Invoice, InvoiceItem } from "@/lib/types"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface InvoiceFormProps {
  onSubmit: (invoice: Invoice) => void
  language: Language
  // resetKey increments to force the form to re-randomize its fields
  resetKey?: number
}

export function InvoiceForm({ onSubmit, language, resetKey }: InvoiceFormProps) {
  const [selectedStore, setSelectedStore] = useState("store002")
  const [selectedCustomer, setSelectedCustomer] = useState("")
  const [invoiceDate, setInvoiceDate] = useState("")
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([{ itemId: "", quantity: 1 }])

  const randomDateInRange = (start: string, end: string) => {
    // start/end in YYYY-MM-DD
    const startTs = new Date(start + 'T00:00:00').getTime()
    const endTs = new Date(end + 'T23:59:59').getTime()
    const randTs = Math.floor(Math.random() * (endTs - startTs + 1)) + startTs
    const d = new Date(randTs)
    return d.toISOString().split('T')[0]
  }

  // Prefill date input with a random date in the requested range on mount
  useEffect(() => {
    setInvoiceDate(randomDateInRange('2025-01-01', '2025-08-31'))
  }, [resetKey])

  // Prefill the items list with a random selection of items and random quantities
  useEffect(() => {
    const randomizeItems = () => {
      const maxItems = 4
      const minItems = 2
      const count = Math.floor(Math.random() * (maxItems - minItems + 1)) + minItems

      // Copy item ids to pick from
      const pool = items.map((i) => i.id)

      const pickRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)]

      const selected: InvoiceItem[] = []
      for (let i = 0; i < count; i++) {
        let id = pickRandom(pool)
        const tries = 5
        let attempt = 2
        while (selected.some((s) => s.itemId === id) && attempt < tries) {
          id = pickRandom(pool)
          attempt++
        }

        const quantity = Math.floor(Math.random() * 5) + 1 // quantity 1..5

        selected.push({ itemId: id, quantity })
      }

      setInvoiceItems(selected)
    }

    randomizeItems()
  }, [resetKey])

  const t = translations[language]

  const handleAddItem = () => {
    setInvoiceItems([...invoiceItems, { itemId: "", quantity: 1 }])
  }

  const handleRemoveItem = (index: number) => {
    setInvoiceItems(invoiceItems.filter((_, i) => i !== index))
  }

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...invoiceItems]
    newItems[index] = { ...newItems[index], [field]: value }
    setInvoiceItems(newItems)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const store = stores.find((s) => s.id === selectedStore)
    const customer = customers.find((c) => c.id === selectedCustomer)

    if (!store || !customer) return

    const validItems = invoiceItems.filter((item) => item.itemId && item.quantity > 0)
    if (validItems.length === 0) return

    const itemsWithDetails = validItems.map((item) => {
      const itemData = items.find((i) => i.id === item.itemId)!
      return {
        ...item,
        name: itemData.name,
        price: itemData.price,
        unit: itemData.unit,
        taxRate: itemData.taxRate,
      }
    })

    const subtotal = itemsWithDetails.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = Math.round(subtotal * 0.1)
    const total = subtotal + tax


    const invoice: Invoice = {
      invoiceNumber: `${store.invoiceConfig.prefix}${Date.now().toString().slice(-6)}`,
      // use user-selected date when provided, otherwise random between 2025-01-01 and 2025-08-31
      date: invoiceDate || randomDateInRange('2025-01-01', '2025-08-31'),
      store,
      customer,
      items: itemsWithDetails,
      subtotal,
      tax,
      total,
    }

    onSubmit(invoice)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="store">{t.selectStore}</Label>
          <Select value={selectedStore} onValueChange={setSelectedStore}>
            <SelectTrigger id="store">
              <SelectValue placeholder={t.selectStorePlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {stores.map((store) => {
                const serialNumber = store.id.replace('store', '').padStart(3, '0');
                return (
                  <SelectItem key={store.id} value={store.id}>
                    #{serialNumber} - {store.companyName}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="customer">{t.selectCustomer}</Label>
          <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
            <SelectTrigger id="customer">
              <SelectValue placeholder={t.selectCustomerPlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {customers.map((customer) => {
                const serialNumber = customer.id.replace('customer', '').padStart(3, '0');
                return (
                  <SelectItem key={customer.id} value={customer.id}>
                    #{serialNumber} - {customer.name}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="invoiceDate">{t.date}</Label>
          <Input
            id="invoiceDate"
            type="date"
            value={invoiceDate}
            onChange={(e) => setInvoiceDate(e.target.value)}
            placeholder="Select invoice date"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>{t.items}</Label>
          <Button type="button" size="sm" onClick={handleAddItem}>
            <Plus className="h-4 w-4 mr-1" />
            {t.addItem}
          </Button>
        </div>

        {invoiceItems.map((item, index) => (
          <div key={index} className="flex gap-2 items-end">
            <div className="flex-1 space-y-2">
              <Select value={item.itemId} onValueChange={(value) => handleItemChange(index, "itemId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder={t.selectItemPlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  {items.map((itemData) => (
                    <SelectItem key={itemData.id} value={itemData.id}>
                      {itemData.name} - ¥{itemData.price.toLocaleString()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-24 space-y-2">
              <Input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => handleItemChange(index, "quantity", Number.parseInt(e.target.value) || 1)}
                placeholder={t.quantity}
              />
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => handleRemoveItem(index)}
              disabled={invoiceItems.length === 1}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <Button type="submit" className="w-full" size="lg">
        {t.createInvoice}
      </Button>
    </form>
  )
}
