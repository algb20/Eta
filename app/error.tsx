"use client"

import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[Eta] runtime error:", error)
  }, [error])

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <div className="text-center space-y-4 max-w-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/20">
          <AlertTriangle className="h-7 w-7 text-destructive" />
        </div>
        <h1 className="text-xl font-bold">Something went wrong · حدث خطأ ما</h1>
        <p className="text-sm text-muted-foreground">An unexpected error occurred. Please try again.</p>
        <button
          onClick={reset}
          className="inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Try again · إعادة المحاولة
        </button>
      </div>
    </main>
  )
}
