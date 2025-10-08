const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'

export const api = {
  // Get all invoices
  getInvoices: async () => {
    const response = await fetch(`${API_URL}/api/invoices`)
    if (!response.ok) {
      throw new Error('Failed to fetch invoices')
    }
    return response.json()
  },

  // Create new invoice
  createInvoice: async (invoice: any) => {
    const response = await fetch(`${API_URL}/api/invoices`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invoice),
    })
    if (!response.ok) {
      throw new Error('Failed to create invoice')
    }
    return response.json()
  },

  // Get single invoice
  getInvoice: async (id: string) => {
    const response = await fetch(`${API_URL}/api/invoices/${id}`)
    if (!response.ok) {
      throw new Error('Failed to fetch invoice')
    }
    return response.json()
  },

  // Update invoice
  updateInvoice: async (id: string, invoice: any) => {
    const response = await fetch(`${API_URL}/api/invoices/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invoice),
    })
    if (!response.ok) {
      throw new Error('Failed to update invoice')
    }
    return response.json()
  },

  // Delete invoice
  deleteInvoice: async (id: string) => {
    const response = await fetch(`${API_URL}/api/invoices/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) {
      throw new Error('Failed to delete invoice')
    }
    return response.json()
  },
}