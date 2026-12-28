import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = { title: "Privacy Policy — Eta" }

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-5 py-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-accent mb-6 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Eta
        </Link>

        <h1 className="text-2xl font-bold mb-1">Privacy Policy</h1>
        <p className="text-xs text-muted-foreground mb-6">Eta — Pi Network Innovation Hub · Last updated: 2026</p>

        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">1. Who we are</h2>
            <p>Eta is a non-commercial platform for showcasing innovations, research and inventions within the Pi Network ecosystem. Eta processes <strong>no financial transactions</strong>.</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">2. Data we collect</h2>
            <ul className="list-disc ms-5 space-y-1">
              <li><strong>Pi Network identity:</strong> when you sign in, we receive your Pi username and a unique Pi identifier (UID) to create your account. We never receive your Pi wallet keys or password.</li>
              <li><strong>Content you create:</strong> projects, descriptions, likes and follows you submit.</li>
              <li><strong>Usage analytics:</strong> anonymous, aggregated events (page views, searches) used to improve the platform. These contain no financial data.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">3. How we use it</h2>
            <p>Solely to operate the platform: authenticate you, display your contributions, surface relevant innovations, and measure platform health. We do <strong>not</strong> sell your data or share it with advertisers.</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">4. Storage &amp; security</h2>
            <p>Data is stored on Supabase (PostgreSQL) with row-level security. All traffic is encrypted over HTTPS. Account-changing actions are verified server-side against your Pi access token.</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">5. Your rights</h2>
            <p>You may request deletion of your account and content at any time. Signing out removes your session from this device.</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">6. Contact</h2>
            <p>For privacy requests, contact the platform founder through the Pi Network developer channels associated with this app.</p>
          </section>

          <hr className="border-border/50" />

          <section dir="rtl" className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">سياسة الخصوصية (ملخّص)</h2>
            <p>Eta منصّة غير تجارية لعرض الابتكارات ضمن شبكة Pi، <strong>بدون أي معاملات مالية</strong>. نجمع فقط: اسم ومعرّف Pi لتسجيل دخولك، والمحتوى الذي تنشره، وإحصاءات استخدام مجهولة الهوية. لا نبيع بياناتك ولا نشاركها مع المعلنين. البيانات محميّة بتشفير HTTPS وسياسات صلاحية على مستوى الصفوف. يمكنك طلب حذف حسابك في أي وقت.</p>
          </section>
        </div>
      </div>
    </main>
  )
}
