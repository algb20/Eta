"use client"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Heart, Leaf } from "lucide-react"
import type { Project } from "@/lib/api"
import { t, type Lang } from "@/lib/i18n"

const classColor = (c: string) =>
  c === "Official" ? "bg-accent/20 text-accent border-accent/30"
  : c === "Safe" ? "bg-green-500/20 text-green-400 border-green-500/30"
  : c === "Experimental" ? "bg-warning/20 text-warning border-warning/30"
  : c === "Undocumented" ? "bg-red-500/20 text-red-400 border-red-500/30"
  : "bg-muted text-muted-foreground"

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()

export function ProfileDialog({ author, allProjects, language, onClose, onSelectProject }: {
  author: string | null
  allProjects: Project[]
  language: Lang
  onClose: () => void
  onSelectProject: (p: Project) => void
}) {
  const tr = (k: Parameters<typeof t>[1]) => t(language, k)
  if (!author) return null

  const projects = allProjects.filter((p) => p.author === author)
  const avatar = projects.find((p) => p.authorAvatar)?.authorAvatar || undefined
  const verified = projects.some((p) => p.verified)
  const totalLikes = projects.reduce((s, p) => s + p.likes, 0)
  const totalCarbon = projects.reduce((s, p) => s + Math.abs(p.carbon), 0)

  const stats = [
    { label: tr("innovations"), value: projects.length.toLocaleString() },
    { label: tr("supporters"), value: totalLikes.toLocaleString() },
    { label: tr("totalImpact"), value: `${totalCarbon.toLocaleString()} kg` },
  ]

  return (
    <Dialog open={author !== null} onOpenChange={(o) => { if (!o) onClose() }}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogTitle className="sr-only">{author}</DialogTitle>

        <div className="flex flex-col items-center text-center gap-2 pt-2">
          <Avatar className="h-16 w-16 border border-border">
            <AvatarImage src={avatar} alt={author} />
            <AvatarFallback className="text-lg">{initials(author)}</AvatarFallback>
          </Avatar>
          <div className="flex items-center gap-1.5">
            <h2 className="text-lg font-bold">{author}</h2>
            {verified && <Shield className="h-4 w-4 text-accent" />}
          </div>
          <p className="text-xs text-muted-foreground">{tr("profile")} · Pi Network</p>
        </div>

        <div className="grid grid-cols-3 gap-2 py-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg bg-muted/40 p-2.5 text-center">
              <div className="text-base font-bold">{s.value}</div>
              <div className="text-[10px] text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{tr("innovations")}</p>
          {projects.length === 0 ? (
            <p className="text-xs text-muted-foreground">{tr("noProjectsByAuthor")}</p>
          ) : (
            projects.map((p) => (
              <Card key={p.id} className="cursor-pointer hover:border-accent/50 transition-colors" onClick={() => onSelectProject(p)}>
                <CardContent className="py-2.5 flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{language === "ar" && p.nameAr ? p.nameAr : p.name}</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-2">
                      <span>{p.field}</span>
                      <span className="flex items-center gap-0.5"><Heart className="h-2.5 w-2.5" />{p.likes}</span>
                      <span className="flex items-center gap-0.5"><Leaf className="h-2.5 w-2.5 text-green-500" />{Math.abs(p.carbon).toLocaleString()}</span>
                    </p>
                  </div>
                  <Badge variant="outline" className={`${classColor(p.classification)} text-[10px]`}>{p.classification}</Badge>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
