import Link from "next/link"
import { Leaf } from "lucide-react"

export const metadata = { title: "Not found — Eta" }

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <div className="text-center space-y-4 max-w-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-primary">
          <Leaf className="h-7 w-7 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold">404</h1>
        <p className="text-sm text-muted-foreground">Page not found · الصفحة غير موجودة</p>
        <Link href="/" className="inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
          Back to Eta · العودة إلى Eta
        </Link>
      </div>
    </main>
  )
}
