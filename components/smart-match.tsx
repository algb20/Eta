'use client'

// Smart Match dialog — the flagship "problem → solution" experience.
// Describe a problem; Eta ranks the innovations that solve it, with a match
// score and the terms it matched on (transparent, offline, deterministic).

import { useState } from 'react'
import { Sparkles, Search, ArrowRight, Lightbulb } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { matchProblem, type MatchResult } from '@/lib/match'
import { tierColor } from '@/lib/impact'
import type { Project } from '@/lib/api'
import type { TranslationKey } from '@/lib/i18n'

const SUGGESTIONS: Record<'en' | 'ar', string[]> = {
  en: ['reduce carbon emissions', 'clean drinking water', 'renewable energy', 'plastic waste', 'food security'],
  ar: ['تقليل انبعاثات الكربون', 'مياه شرب نظيفة', 'طاقة متجددة', 'نفايات البلاستيك', 'الأمن الغذائي'],
}

function matchTone(score: number): string {
  if (score >= 75) return 'bg-accent/20 text-accent border-accent/30'
  if (score >= 55) return 'bg-green-500/20 text-green-400 border-green-500/30'
  if (score >= 35) return 'bg-primary/20 text-primary border-primary/30'
  return 'bg-warning/20 text-warning border-warning/30'
}

export function SmartMatch({
  open,
  onOpenChange,
  projects,
  language,
  tr,
  onOpenProject,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  projects: Project[]
  language: 'en' | 'ar'
  tr: (k: TranslationKey) => string
  onOpenProject: (p: Project) => void
}) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<MatchResult[] | null>(null)

  const run = (q: string) => {
    setQuery(q)
    setResults(matchProblem(q, projects))
  }

  const name = (p: Project) => (language === 'ar' && p.nameAr ? p.nameAr : p.name)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            {tr('smartMatch')}
          </DialogTitle>
          <DialogDescription>{tr('smartMatchDesc')}</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            run(query)
          }}
          className="flex gap-2"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr('smartMatchPlaceholder')}
              className="pl-9"
              aria-label={tr('smartMatch')}
            />
          </div>
          <Button type="submit" className="shrink-0 gap-1">
            {tr('findSolutions')}
          </Button>
        </form>

        {/* Suggestions */}
        <div className="flex flex-wrap gap-1.5">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            {tr('tryThese')}:
          </span>
          {SUGGESTIONS[language].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => run(s)}
              className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Results */}
        {results !== null && (
          <div className="space-y-2">
            {results.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">{tr('noMatchesYet')}</p>
            ) : (
              <>
                <p className="text-xs font-medium text-muted-foreground">{tr('matchedSolutions')}</p>
                {results.map((m) => (
                  <button
                    key={m.project.id}
                    type="button"
                    onClick={() => {
                      onOpenProject(m.project)
                      onOpenChange(false)
                    }}
                    className="group w-full rounded-lg border border-border bg-card p-3 text-start transition-colors hover:border-primary/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="line-clamp-1 font-medium text-foreground">{name(m.project)}</span>
                      <Badge variant="outline" className={`shrink-0 tabular-nums ${matchTone(m.score)}`}>
                        {m.score}% {tr('matchLabel')}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{m.project.field}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1">
                      <span className="text-[10px] text-muted-foreground">{tr('matchedOn')}:</span>
                      {m.reasons.map((r) => (
                        <span key={r} className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] text-primary">
                          {r}
                        </span>
                      ))}
                      <ArrowRight className="ms-auto h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </>
            )}
          </div>
        )}

        <p className="text-center text-[10px] text-muted-foreground">{tr('transparentEngine')}</p>
      </DialogContent>
    </Dialog>
  )
}
