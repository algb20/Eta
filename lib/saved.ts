// Local bookmarks ("Saved"). Persisted in localStorage so they survive reloads
// and work fully offline, with no backend required.

const KEY = "eta_saved"

export function getSaved(): string[] {
  if (typeof window === "undefined") return []
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]")
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

export function persistSaved(ids: string[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(KEY, JSON.stringify(ids))
  } catch {
    /* ignore quota errors */
  }
}
