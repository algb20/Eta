"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Leaf, Droplets, Zap, FlaskConical, Heart, BarChart3, TrendingUp } from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend,
} from "recharts"
import type { Project, PlatformStats } from "@/lib/api"
import { t, type Lang } from "@/lib/i18n"

const CLASS_COLORS: Record<string, string> = {
  Official: "#A8B3FF", Safe: "#22c55e", Experimental: "#eab308", Undocumented: "#ef4444",
}
const FIELD_PALETTE = ["#A8B3FF", "#22c55e", "#eab308", "#3b82f6", "#f472b6", "#2dd4bf", "#fb923c", "#a78bfa"]
const AXIS = "hsl(0 0% 60%)"
const tooltipStyle = { background: "#0f0f0f", border: "1px solid #262626", borderRadius: 8, fontSize: 12, color: "#fafafa" }

export function ImpactDashboard({ projects, stats, language, isAdmin, onOpenAdmin }: {
  projects: Project[]
  stats: PlatformStats | null
  language: Lang
  isAdmin: boolean
  onOpenAdmin: () => void
}) {
  const tr = (k: Parameters<typeof t>[1]) => t(language, k)

  const co2 = projects.reduce((s, p) => s + Math.abs(p.carbon), 0)
  const water = projects.reduce((s, p) => s + p.waterSaved, 0)
  const energy = projects.reduce((s, p) => s + p.energyGenerated, 0)
  const supporters = projects.reduce((s, p) => s + p.likes, 0)

  const byField = Object.values(
    projects.reduce((acc: Record<string, { field: string; value: number }>, p) => {
      acc[p.field] = acc[p.field] || { field: p.field, value: 0 }
      acc[p.field].value += Math.abs(p.carbon)
      return acc
    }, {}),
  ).sort((a, b) => b.value - a.value)

  const byClass = ["Official", "Safe", "Experimental", "Undocumented"]
    .map((name) => ({ name, value: projects.filter((p) => p.classification === name).length }))
    .filter((d) => d.value > 0)

  const byStage = ["Research", "Pilot Testing", "Field Testing", "Production"]
    .map((stage) => ({ stage, value: projects.filter((p) => p.stage === stage).length }))
    .filter((d) => d.value > 0)

  const topInnovations = [...projects].sort((a, b) => (b.likes + b.views) - (a.likes + a.views)).slice(0, 3)
  const topAuthors = Object.values(
    projects.reduce((acc: Record<string, { author: string; carbon: number }>, p) => {
      acc[p.author] = acc[p.author] || { author: p.author, carbon: 0 }
      acc[p.author].carbon += Math.abs(p.carbon)
      return acc
    }, {}),
  ).sort((a, b) => b.carbon - a.carbon).slice(0, 3)

  const tiles = [
    { icon: <Leaf className="h-4 w-4 text-green-500" />, label: tr("co2Saved"), value: `${co2.toLocaleString()}`, unit: "kg" },
    { icon: <Droplets className="h-4 w-4 text-blue-500" />, label: tr("waterTotal"), value: water.toLocaleString(), unit: "L" },
    { icon: <Zap className="h-4 w-4 text-yellow-500" />, label: tr("energyTotal"), value: energy.toLocaleString(), unit: "kWh" },
    { icon: <FlaskConical className="h-4 w-4 text-accent" />, label: tr("projects"), value: projects.length.toLocaleString(), unit: "" },
    { icon: <Heart className="h-4 w-4 text-red-500" />, label: tr("supporters"), value: supporters.toLocaleString(), unit: "" },
  ]

  return (
    <div className="space-y-4">
      {/* Summary tiles */}
      <div className="grid grid-cols-2 gap-2">
        {tiles.map((t2) => (
          <Card key={t2.label} className="bg-muted/30">
            <CardContent className="py-3">
              <div className="flex items-center gap-2 mb-1">{t2.icon}<span className="text-[10px] text-muted-foreground">{t2.label}</span></div>
              <div className="text-lg font-bold">{t2.value} <span className="text-[10px] font-normal text-muted-foreground">{t2.unit}</span></div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CO2 by field */}
      <Card>
        <CardContent className="pt-4">
          <p className="text-xs font-medium mb-3">{tr("co2ByField")}</p>
          <ResponsiveContainer width="100%" height={Math.max(120, byField.length * 34)}>
            <BarChart data={byField} layout="vertical" margin={{ left: 8, right: 16, top: 0, bottom: 0 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="field" width={96} tick={{ fill: AXIS, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.04)" }} formatter={(v: any) => [`${Number(v).toLocaleString()} kg`, "CO₂"]} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {byField.map((_, i) => <Cell key={i} fill={FIELD_PALETTE[i % FIELD_PALETTE.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {/* Classification donut */}
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs font-medium mb-1">{tr("byClassification")}</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={byClass} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70} paddingAngle={2}>
                  {byClass.map((d) => <Cell key={d.name} fill={CLASS_COLORS[d.name]} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11, color: AXIS }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Stage bars */}
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs font-medium mb-3">{tr("byStage")}</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={byStage} margin={{ left: -20, right: 8, top: 0, bottom: 0 }}>
                <XAxis dataKey="stage" tick={{ fill: AXIS, fontSize: 9 }} axisLine={false} tickLine={false} interval={0} />
                <YAxis allowDecimals={false} tick={{ fill: AXIS, fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar dataKey="value" fill="#A8B3FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Leaderboards */}
      <div className="grid grid-cols-1 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs font-medium mb-2 flex items-center gap-1.5"><TrendingUp className="h-3.5 w-3.5 text-accent" />{tr("topInnovations")}</p>
            <div className="space-y-2">
              {topInnovations.map((p, i) => (
                <div key={p.id} className="flex items-center gap-2.5">
                  <span className="text-xs font-bold text-muted-foreground w-4">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{language === "ar" && p.nameAr ? p.nameAr : p.name}</p>
                    <p className="text-[10px] text-muted-foreground">{p.likes} ♥ · {p.views.toLocaleString()} {tr("views")}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs font-medium mb-2 flex items-center gap-1.5"><Leaf className="h-3.5 w-3.5 text-green-500" />{tr("topContributors")}</p>
            <div className="space-y-2">
              {topAuthors.map((a, i) => (
                <div key={a.author} className="flex items-center gap-2.5">
                  <span className="text-xs font-bold text-muted-foreground w-4">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{a.author}</p>
                    <p className="text-[10px] text-muted-foreground">{a.carbon.toLocaleString()} kg CO₂</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {isAdmin && (
        <Button variant="outline" className="w-full bg-transparent" onClick={onOpenAdmin}>
          <BarChart3 className="h-4 w-4 mr-2" />{tr("openAdmin")}
        </Button>
      )}
    </div>
  )
}
