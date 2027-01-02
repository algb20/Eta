// Client-side retention & reputation engine.
//
// Drives the single biggest lever for the Pi Next "Community Engagement"
// award: getting people to come back. It tracks a daily visit streak,
// lifetime reputation points / levels, and a rotating weekly challenge.
//
// All state lives in localStorage, so it works with or without a backend and
// never blocks the UI. It can later be synced to Supabase for cross-device
// continuity without changing any callers.

import type { TranslationKey } from "./i18n"

const KEY = "eta_engagement_v1"

export interface Engagement {
  streak: number // current consecutive-day streak
  longest: number // longest streak ever reached
  lastVisit: string // YYYY-MM-DD of the last recorded visit
  points: number // lifetime reputation points
  actions: Record<string, number> // counts per action type
  week: string // ISO week id the challenge progress belongs to
  challenge: number // distinct discoveries this week (challenge progress)
}

export interface Level {
  index: number
  titleKey: TranslationKey
  min: number
  next: number | null // points required for the next level (null at max)
}

// Reputation ladder. Titles are i18n keys resolved by the UI.
const LADDER: { titleKey: TranslationKey; min: number }[] = [
  { titleKey: "lvlExplorer", min: 0 },
  { titleKey: "lvlContributor", min: 100 },
  { titleKey: "lvlInnovator", min: 300 },
  { titleKey: "lvlPioneer", min: 700 },
  { titleKey: "lvlLuminary", min: 1500 },
  { titleKey: "lvlLegend", min: 3000 },
]

// Points awarded per action. Kept modest so the streak stays the main driver.
export const POINTS: Record<string, number> = {
  visit: 5,
  streak_milestone: 20, // every 7-day streak
  view: 1,
  discover: 2,
  like: 3,
  follow: 3,
  save: 2,
  share: 5,
  compare: 4,
  submit: 50,
}

export const CHALLENGE_GOAL = 3

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

// ISO-8601 week id, e.g. "2027-W01".
function isoWeek(d = new Date()): string {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const day = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`
}

function daysBetween(a: string, b: string): number {
  const ms = new Date(b + "T00:00:00Z").getTime() - new Date(a + "T00:00:00Z").getTime()
  return Math.round(ms / 86400000)
}

function fresh(): Engagement {
  return { streak: 0, longest: 0, lastVisit: "", points: 0, actions: {}, week: isoWeek(), challenge: 0 }
}

export function loadEngagement(): Engagement {
  if (typeof window === "undefined") return fresh()
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return fresh()
    const e = { ...fresh(), ...JSON.parse(raw) } as Engagement
    // Reset the weekly challenge when the ISO week rolls over.
    if (e.week !== isoWeek()) {
      e.week = isoWeek()
      e.challenge = 0
    }
    return e
  } catch {
    return fresh()
  }
}

function save(e: Engagement) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(KEY, JSON.stringify(e))
  } catch {
    /* storage may be full/blocked — engagement is best-effort */
  }
}

export interface VisitResult {
  engagement: Engagement
  isNewDay: boolean
  streakIncreased: boolean
}

/** Record that the app was opened today; extend or reset the streak. */
export function recordVisit(): VisitResult {
  const e = loadEngagement()
  const t = today()
  if (e.lastVisit === t) return { engagement: e, isNewDay: false, streakIncreased: false }

  const gap = e.lastVisit ? daysBetween(e.lastVisit, t) : 1
  let streakIncreased = false
  if (gap === 1) {
    e.streak += 1
    streakIncreased = true
  } else {
    e.streak = 1 // missed a day (or first ever) — restart
    streakIncreased = e.lastVisit === ""
  }
  e.lastVisit = t
  e.longest = Math.max(e.longest, e.streak)
  e.points += POINTS.visit
  if (e.streak > 0 && e.streak % 7 === 0) e.points += POINTS.streak_milestone
  save(e)
  return { engagement: e, isNewDay: true, streakIncreased }
}

/** Award reputation points for an action and return the updated state. */
export function awardPoints(action: keyof typeof POINTS): Engagement {
  const e = loadEngagement()
  const amount = POINTS[action] ?? 0
  e.points += amount
  e.actions[action] = (e.actions[action] ?? 0) + 1
  save(e)
  return e
}

/** Advance the weekly "discover" challenge by one distinct discovery. */
export function advanceChallenge(): { engagement: Engagement; justCompleted: boolean } {
  const e = loadEngagement()
  const was = e.challenge >= CHALLENGE_GOAL
  if (e.challenge < CHALLENGE_GOAL) e.challenge += 1
  save(e)
  const now = e.challenge >= CHALLENGE_GOAL
  return { engagement: e, justCompleted: !was && now }
}

/** Resolve the current and next level for a given point total. */
export function getLevel(points: number): Level {
  let idx = 0
  for (let i = 0; i < LADDER.length; i++) if (points >= LADDER[i].min) idx = i
  const next = idx < LADDER.length - 1 ? LADDER[idx + 1].min : null
  return { index: idx, titleKey: LADDER[idx].titleKey, min: LADDER[idx].min, next }
}

/** Progress (0–1) toward the next level. */
export function levelProgress(points: number): number {
  const lvl = getLevel(points)
  if (lvl.next === null) return 1
  return Math.min(1, (points - lvl.min) / (lvl.next - lvl.min))
}
