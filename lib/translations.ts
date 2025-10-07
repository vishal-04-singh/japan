export const translations = {
  ja: {
    // Navigation & Actions
    invoiceList: "請求書リスト",
    newInvoice: "新規作成",
    createNewInvoice: "新規請求書作成",
    cancel: "キャンセル",
    print: "印刷",
    download: "ダウンロード",
    delete: "削除",
    selectOrCreate: "請求書を選択するか、新規作成してください",

    // Form Labels
    selectStore: "店舗選択",
    selectCustomer: "顧客選択",
    selectStorePlaceholder: "店舗を選択",
    selectCustomerPlaceholder: "顧客を選択",
    items: "商品",
    addItem: "商品追加",
    selectItemPlaceholder: "商品を選択",
    quantity: "数量",
    createInvoice: "請求書を作成",

    // Invoice
    invoice: "請求書",
    invoiceNumber: "請求書番号",
    date: "日付",
    billTo: "請求先",
    billFrom: "請求元",
    description: "説明",
    qty: "数量",
    price: "価格",
    amount: "額",
    subtotal: "小計",
    vat: "付加価値税",
    discount: "割引",
    total: "合計",
    footer: "交換またはクレームの場合には、店舗チームによる商品の検査が必須となります。",
  },
  en: {
    // Navigation & Actions
    invoiceList: "Invoice List",
    newInvoice: "New",
    createNewInvoice: "Create New Invoice",
    cancel: "Cancel",
    print: "Print",
    download: "Download",
    delete: "Delete",
    selectOrCreate: "Select an invoice or create a new one",

    // Form Labels
    selectStore: "Select Store",
    selectCustomer: "Select Customer",
    selectStorePlaceholder: "Choose a store",
    selectCustomerPlaceholder: "Choose a customer",
    items: "Items",
    addItem: "Add Item",
    selectItemPlaceholder: "Choose an item",
    quantity: "Quantity",
    createInvoice: "Create Invoice",

    // Invoice
    invoice: "INVOICE",
    invoiceNumber: "Invoice Number",
    date: "Date",
    billTo: "Bill To",
    billFrom: "Bill From",
    description: "Description",
    qty: "Qty",
    price: "Price",
    amount: "Amount",
    subtotal: "Subtotal",
    vat: "VAT (10%)",
    discount: "Discount",
    total: "Total",
    footer: "For exchanges or claims, product inspection by the store team is mandatory.",
  },
}

export type Language = keyof typeof translations
