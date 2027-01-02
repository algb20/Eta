// Smart Match — a transparent "problem → solution" relevance engine.
//
// The flagship differentiator: a user describes a real-world problem and Eta
// instantly ranks the innovations that best solve it, with a match score and
// the exact terms it matched on. Fully deterministic and explainable (no
// black box, no backend, works offline) — transparency is a core value.

import type { Project } from "./api"

export interface MatchResult {
  project: Project
  score: number // 0–100 relevance
  reasons: string[] // terms that matched (shown to the user)
}

// Minimal bilingual stop-word list so scoring focuses on meaningful terms.
const STOP = new Set([
  "the", "a", "an", "and", "or", "for", "to", "of", "in", "on", "with", "how", "can", "i",
  "we", "need", "want", "is", "are", "my", "our", "that", "this", "it", "by", "at", "from",
  "reduce", "improve", "better", "more", "less", "using", "use", "help", "make", "problem",
  "في", "من", "على", "و", "أو", "ال", "إلى", "عن", "مع", "كيف", "هل", "أن", "هذا", "هذه",
  "نحتاج", "نريد", "مشكلة", "حل", "كيفية", "عبر", "لكي",
])

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !STOP.has(w))
}

function trustWeight(c: string): number {
  switch (c) {
    case "Official":
      return 1
    case "Safe":
      return 0.85
    case "Experimental":
      return 0.7
    default:
      return 0.55
  }
}

/** Rank innovations by how well they solve the described problem. */
export function matchProblem(query: string, projects: Project[]): MatchResult[] {
  const tokens = Array.from(new Set(tokenize(query)))
  if (tokens.length === 0) return []

  const results: MatchResult[] = []
  for (const p of projects) {
    const name = `${p.name} ${p.nameAr ?? ""}`.toLowerCase()
    const body = `${p.description ?? ""} ${p.descriptionAr ?? ""}`.toLowerCase()
    const field = p.field.toLowerCase()

    let hits = 0
    let weighted = 0
    const reasons: string[] = []
    for (const t of tokens) {
      const inName = name.includes(t)
      const inField = field.includes(t)
      const inBody = body.includes(t)
      if (inName || inField || inBody) {
        hits++
        // Name/field matches are stronger signals than body matches.
        weighted += inName ? 1 : inField ? 0.9 : 0.6
        if (reasons.length < 5) reasons.push(t)
      }
    }
    if (hits === 0) continue

    const coverage = weighted / tokens.length // 0..1, how much of the query matched
    const impactNorm = p.impact / 100
    const trust = trustWeight(p.classification)

    const score = Math.round(
      Math.min(100, (coverage * 0.6 + impactNorm * 0.25 + trust * 0.15) * 100),
    )
    results.push({ project: p, score, reasons })
  }

  return results.sort((a, b) => b.score - a.score).slice(0, 6)
}
