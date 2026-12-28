import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = { title: "Terms of Use — Eta" }

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-5 py-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-accent mb-6 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Eta
        </Link>

        <h1 className="text-2xl font-bold mb-1">Terms of Use</h1>
        <p className="text-xs text-muted-foreground mb-6">Eta — Pi Network Innovation Hub · Last updated: 2026</p>

        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">1. The service</h2>
            <p>Eta is a platform for discovering and showcasing innovations, research and inventions in the Pi Network ecosystem. It is provided “as is”, for informational and community purposes, with <strong>no financial transactions</strong> of any kind.</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">2. Accounts</h2>
            <p>You sign in with your Pi Network identity. You are responsible for the content you submit and for keeping your Pi account secure.</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">3. Content &amp; conduct</h2>
            <ul className="list-disc ms-5 space-y-1">
              <li>You must own, or have the right to publish, any project, text or media you submit.</li>
              <li>Submissions are reviewed and classified by the platform administrator before appearing publicly.</li>
              <li>No unlawful, misleading, infringing or harmful content.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">4. Intellectual property</h2>
            <p>You retain ownership of your submissions. By publishing on Eta you grant the platform a non-exclusive licence to display them within the service. Sustainability metrics are self-reported by authors.</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">5. Disclaimer</h2>
            <p>Eta does not guarantee the accuracy of user submissions or external “Radar” signals, which link to third-party sources. Use your own judgement.</p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-1">6. Changes</h2>
            <p>These terms may be updated. Continued use after changes constitutes acceptance.</p>
          </section>

          <hr className="border-border/50" />

          <section dir="rtl" className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">شروط الاستخدام (ملخّص)</h2>
            <p>Eta منصّة لعرض واكتشاف الابتكارات ضمن شبكة Pi، تُقدَّم «كما هي» وبدون أي معاملات مالية. تسجّل الدخول بهوية Pi وأنت مسؤول عن محتواك. يجب أن تملك حقوق ما تنشره، وتُراجع المشاريع وتُصنّف من مدير المنصّة قبل ظهورها. تحتفظ بملكية مساهماتك مع منح المنصّة ترخيصاً لعرضها. لا نضمن دقّة المحتوى أو مصادر «الرادار» الخارجية.</p>
          </section>
        </div>
      </div>
    </main>
  )
}
