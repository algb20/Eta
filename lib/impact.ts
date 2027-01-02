// Transparent, unified "Eta Impact Score" (0–100).
//
// Blends real, comparable signals into one number so users and judges can rank
// innovations at a glance. The formula is deterministic and documented here —
// transparency is a core differentiator (no black-box ranking).

import type { Project } from "./api"

export interface ImpactBreakdown {
  score: number
  tier: string
  parts: { label: string; value: number; weight: number }[]
}

export function impactBreakdown(p: Project): ImpactBreakdown {
  const declaredImpact = clamp(p.impact)
  const sustainability = clamp(p.sustainability)
  const engagement = clamp(p.likes / 5) // 500 likes → 100
  const reach = clamp(p.views / 100) // 10k views → 100
  const completeness = clamp(
    50 +
      (p.hasVideo ? 15 : 0) +
      (p.hasDocuments ? 10 : 0) +
      (p.verified ? 15 : 0) +
      (p.description || p.descriptionAr ? 10 : 0),
  )

  const parts = [
    { label: "Impact", value: declaredImpact, weight: 0.35 },
    { label: "Sustainability", value: sustainability, weight: 0.25 },
    { label: "Engagement", value: engagement, weight: 0.15 },
    { label: "Completeness", value: completeness, weight: 0.15 },
    { label: "Reach", value: reach, weight: 0.1 },
  ]

  const score = Math.round(parts.reduce((s, p) => s + p.value * p.weight, 0))
  return { score: clamp(score), tier: tierFor(score), parts }
}

export function impactScore(p: Project): number {
  return impactBreakdown(p).score
}

export function tierFor(score: number): string {
  if (score >= 90) return "A+"
  if (score >= 80) return "A"
  if (score >= 70) return "B"
  if (score >= 55) return "C"
  return "D"
}

export function tierColor(tier: string): string {
  switch (tier) {
    case "A+":
      return "bg-accent/20 text-accent border-accent/30"
    case "A":
      return "bg-green-500/20 text-green-400 border-green-500/30"
    case "B":
      return "bg-primary/20 text-primary border-primary/30"
    case "C":
      return "bg-warning/20 text-warning border-warning/30"
    default:
      return "bg-muted text-muted-foreground border-border"
  }
}

function clamp(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)))
}
