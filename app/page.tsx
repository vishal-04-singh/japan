import { InvoiceGenerator } from "@/components/invoice-generator"

export default function Home() {
  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Invoice Generation System</h1>
          <p className="text-muted-foreground">請求書生成システム</p>
        </div>
        <InvoiceGenerator />
      </div>
    </main>
  )
}
