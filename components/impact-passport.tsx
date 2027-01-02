'use client'

// Impact Passport — a shareable personal card that turns a user's engagement
// (level, streak, points, discoveries) into something they want to post. A
// viral growth loop that feeds the Pi Next community-engagement award, and a
// retention reward that makes progress feel tangible.

import { Flame, Zap, Trophy, Eye, Share2, Leaf } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getLevel, type Engagement } from '@/lib/engagement'
import type { TranslationKey } from '@/lib/i18n'

export function ImpactPassport({
  open,
  onOpenChange,
  engagement,
  username,
  tr,
  onShared,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  engagement: Engagement | null
  username: string
  tr: (k: TranslationKey) => string
  onShared?: () => void
}) {
  const e = engagement
  const level = getLevel(e?.points ?? 0)
  const discovered = e?.actions?.view ?? 0
  const shared = e?.actions?.share ?? 0

  const share = async () => {
    const url = typeof window !== 'undefined' ? window.location.origin : ''
    const text = `${tr('passportTagline')} — ${tr(level.titleKey)} · 🔥${e?.streak ?? 0} · ⚡${e?.points ?? 0}`
    try {
      if (typeof navigator !== 'undefined' && (navigator as any).share) {
        await (navigator as any).share({ title: tr('impactPassport'), text, url })
      } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(`${text}\n${url}`)
      }
      onShared?.()
    } catch {
      /* cancelled */
    }
  }

  const stat = (icon: React.ReactNode, value: number | string, label: string) => (
    <div className="flex flex-col items-center gap-0.5 rounded-lg bg-background/60 py-2.5">
      <span className="flex items-center gap-1 text-lg font-bold tabular-nums text-foreground">
        {icon}
        {value}
      </span>
      <span className="text-[10px] text-muted-foreground">{label}</span>
    </div>
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="sr-only">{tr('impactPassport')}</DialogTitle>
        </DialogHeader>

        {/* The passport card */}
        <div className="overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-accent/15">
          <div className="flex items-center justify-between border-b border-border/50 px-4 py-2.5">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Leaf className="h-4 w-4 text-primary" aria-hidden="true" />
              Eta · {tr('impactPassport')}
            </span>
            <Badge variant="outline" className="gap-1 border-primary/30 bg-primary/10 text-primary">
              <Trophy className="h-3 w-3" aria-hidden="true" />
              {tr(level.titleKey)}
            </Badge>
          </div>

          <div className="space-y-3 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-lg font-bold text-white">
                {(username || 'P').slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold text-foreground">{username || 'Pioneer'}</p>
                <p className="text-xs text-muted-foreground">{tr('passportTagline')}</p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {stat(<Flame className="h-4 w-4 text-warning" aria-hidden="true" />, e?.streak ?? 0, tr('dayStreak'))}
              {stat(<Zap className="h-4 w-4 text-accent" aria-hidden="true" />, e?.points ?? 0, tr('points'))}
              {stat(<Eye className="h-4 w-4 text-primary" aria-hidden="true" />, discovered, tr('discoveredLabel'))}
              {stat(<Share2 className="h-4 w-4 text-green-400" aria-hidden="true" />, shared, tr('sharedLabel'))}
            </div>
          </div>
        </div>

        <Button onClick={share} className="w-full gap-2">
          <Share2 className="h-4 w-4" aria-hidden="true" />
          {tr('sharePassport')}
        </Button>
      </DialogContent>
    </Dialog>
  )
}
