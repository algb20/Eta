"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Legend, Tooltip } from "recharts"
import type { Project } from "@/lib/api"
import { t, type Lang } from "@/lib/i18n"

const SERIES = ["#A8B3FF", "#22c55e", "#eab308"]
const tooltipStyle = { background: "#0f0f0f", border: "1px solid #262626", borderRadius: 8, fontSize: 12, color: "#fafafa" }

export function CompareDialog({ open, onOpenChange, projects, language, onRemove }: {
  open: boolean
  onOpenChange: (o: boolean) => void
  projects: Project[]
  language: Lang
  onRemove: (id: string) => void
}) {
  const tr = (k: Parameters<typeof t>[1]) => t(language, k)
  const nm = (p: Project) => (language === "ar" && p.nameAr ? p.nameAr : p.name)
  const short = (p: Project) => nm(p).length > 16 ? nm(p).slice(0, 15) + "…" : nm(p)

  const maxOf = (f: (p: Project) => number) => Math.max(1, ...projects.map(f))
  const maxCarbon = maxOf((p) => Math.abs(p.carbon))
  const maxWater = maxOf((p) => p.waterSaved)
  const maxEnergy = maxOf((p) => p.energyGenerated)

  // Radar axes, each project a series, metrics normalised to 0-100.
  const axes = [
    { metric: tr("impact"), get: (p: Project) => p.impact },
    { metric: tr("sustainability"), get: (p: Project) => p.sustainability },
    { metric: "CO₂", get: (p: Project) => (Math.abs(p.carbon) / maxCarbon) * 100 },
    { metric: "H₂O", get: (p: Project) => (p.waterSaved / maxWater) * 100 },
    { metric: "kWh", get: (p: Project) => (p.energyGenerated / maxEnergy) * 100 },
  ]
  const radarData = axes.map((a) => {
    const row: Record<string, any> = { metric: a.metric }
    projects.forEach((p, i) => { row[`p${i}`] = Math.round(a.get(p)) })
    return row
  })

  const rows: { label: string; val: (p: Project) => string }[] = [
    { label: tr("impact"), val: (p) => `${p.impact}%` },
    { label: tr("sustainability"), val: (p) => `${p.sustainability}%` },
    { label: "CO₂ (kg)", val: (p) => Math.abs(p.carbon).toLocaleString() },
    { label: "H₂O (L)", val: (p) => p.waterSaved.toLocaleString() },
    { label: "kWh", val: (p) => p.energyGenerated.toLocaleString() },
    { label: tr("field"), val: (p) => p.field },
    { label: "", val: (p) => p.classification },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{tr("compareTitle")}</DialogTitle>
          <DialogDescription>{projects.length < 2 ? tr("compareHint") : `${projects.length} ${tr("innovations").toLowerCase()}`}</DialogDescription>
        </DialogHeader>

        {projects.length < 2 ? (
          <div className="py-10 text-center text-sm text-muted-foreground">{tr("compareHint")}</div>
        ) : (
          <div className="space-y-4">
            {/* Selected chips */}
            <div className="flex flex-wrap gap-2">
              {projects.map((p, i) => (
                <Badge key={p.id} variant="outline" className="gap-1.5 py-1" style={{ borderColor: SERIES[i] }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: SERIES[i] }} />
                  {short(p)}
                  <button onClick={() => onRemove(p.id)} className="ml-1 text-muted-foreground hover:text-foreground"><X className="h-3 w-3" /></button>
                </Badge>
              ))}
            </div>

            {/* Radar */}
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={radarData} outerRadius={90}>
                <PolarGrid stroke="#262626" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(0 0% 70%)", fontSize: 11 }} />
                {projects.map((p, i) => (
                  <Radar key={p.id} name={short(p)} dataKey={`p${i}`} stroke={SERIES[i]} fill={SERIES[i]} fillOpacity={0.18} />
                ))}
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
              </RadarChart>
            </ResponsiveContainer>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-border/60">
                    <th className="text-start py-2 pe-2 font-medium text-muted-foreground">{tr("metric")}</th>
                    {projects.map((p, i) => (
                      <th key={p.id} className="text-start py-2 px-2 font-medium" style={{ color: SERIES[i] }}>{short(p)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, ri) => (
                    <tr key={ri} className="border-b border-border/30">
                      <td className="py-2 pe-2 text-muted-foreground">{r.label}</td>
                      {projects.map((p) => <td key={p.id} className="py-2 px-2">{r.val(p)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
