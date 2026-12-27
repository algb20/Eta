"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Heart, Share2, PlayCircle, FlaskConical, Leaf, Droplets, Zap, Eye, FileText, Bookmark, QrCode as QrCodeIcon, GitCompare } from "lucide-react"
import { usePi } from "@/components/pi-provider"
import { QrCode } from "@/components/qr-code"
import type { Project } from "@/lib/api"
import { t, type Lang } from "@/lib/i18n"

const classColor = (c: string) =>
  c === "Official" ? "bg-accent/20 text-accent border-accent/30"
  : c === "Safe" ? "bg-green-500/20 text-green-400 border-green-500/30"
  : c === "Experimental" ? "bg-warning/20 text-warning border-warning/30"
  : c === "Undocumented" ? "bg-red-500/20 text-red-400 border-red-500/30"
  : "bg-muted text-muted-foreground"

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()

export function ProjectDetail({ project, allProjects, language, onClose, onLike, onFollow, onShare, onSelect, onAuthor, saved, onSave, compareActive, onToggleCompare }: {
  project: Project | null
  allProjects: Project[]
  language: Lang
  onClose: () => void
  onLike: (p: Project) => void
  onFollow: (p: Project) => void
  onShare: (p: Project) => void
  onSelect: (p: Project) => void
  onAuthor: (author: string) => void
  saved: boolean
  onSave: (p: Project) => void
  compareActive: boolean
  onToggleCompare: (p: Project) => void
}) {
  const pi = usePi()
  const tr = (k: Parameters<typeof t>[1]) => t(language, k)
  const [showQr, setShowQr] = useState(false)
  if (!project) return null

  const link = typeof window !== "undefined" ? `${window.location.origin}/?project=${project.id}` : ""

  const name = language === "ar" && project.nameAr ? project.nameAr : project.name
  const desc = language === "ar" && project.descriptionAr ? project.descriptionAr : project.description
  const liked = pi.myLikes.has(project.id)
  const following = pi.myFollows.has(project.id)
  const similar = allProjects.filter((p) => p.id !== project.id && p.field === project.field).slice(0, 4)

  const metrics = [
    { icon: <Leaf className="h-4 w-4 text-green-500" />, label: "kg CO₂", value: Math.abs(project.carbon) },
    { icon: <Droplets className="h-4 w-4 text-blue-500" />, label: "L H₂O", value: project.waterSaved },
    { icon: <Zap className="h-4 w-4 text-yellow-500" />, label: "kWh", value: project.energyGenerated },
  ].filter((m) => m.value > 0)

  return (
    <Dialog open={project !== null} onOpenChange={(o) => { if (!o) onClose() }}>
      <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto">
        <DialogTitle className="sr-only">{name}</DialogTitle>

        {/* Author + classification */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 cursor-pointer" onClick={() => onAuthor(project.author)}>
            <Avatar className="h-11 w-11 border border-border">
              <AvatarImage src={project.authorAvatar || undefined} alt={project.author} />
              <AvatarFallback>{initials(project.author)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-medium truncate hover:text-accent transition-colors">{project.author}</p>
                {project.verified && <Shield className="h-3.5 w-3.5 text-accent flex-shrink-0" />}
              </div>
              <p className="text-xs text-muted-foreground">{project.field} · {project.stage}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Button variant="ghost" size="icon" className="h-8 w-8 bg-transparent" aria-label={tr("save")} onClick={() => onSave(project)}>
              <Bookmark className={`h-4 w-4 ${saved ? "fill-accent text-accent" : "text-muted-foreground"}`} />
            </Button>
            <Badge variant="outline" className={classColor(project.classification)}>{project.classification}</Badge>
          </div>
        </div>

        {/* Title + description */}
        <div className="space-y-2">
          <h2 className="text-xl font-bold leading-tight">{name}</h2>
          {desc && (
            <div>
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">{tr("aboutProject")}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          )}
        </div>

        {/* Video */}
        {project.videoUrl && /^https:\/\//i.test(project.videoUrl) && (
          <div className="aspect-video bg-muted rounded-lg overflow-hidden">
            <iframe src={project.videoUrl} className="w-full h-full"
              sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
              referrerPolicy="no-referrer" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen title={project.name} />
          </div>
        )}

        {/* Impact + sustainability */}
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{tr("impactMetrics")}</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs"><span className="text-muted-foreground">{tr("impact")}</span><span className="font-medium">{project.impact}%</span></div>
              <Progress value={project.impact} className="h-1.5" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs"><span className="text-muted-foreground">{tr("sustainability")}</span><span className="font-medium">{project.sustainability}%</span></div>
              <Progress value={project.sustainability} className="h-1.5 [&>div]:bg-green-500" />
            </div>
          </div>
        </div>

        {/* Environmental impact + stats */}
        {metrics.length > 0 && (
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{tr("environmentalImpact")}</p>
            <div className="grid grid-cols-3 gap-2">
              {metrics.map((m, i) => (
                <div key={i} className="rounded-lg bg-muted/40 p-2.5 text-center">
                  <div className="flex justify-center mb-1">{m.icon}</div>
                  <div className="text-sm font-bold">{m.value.toLocaleString()}</div>
                  <div className="text-[10px] text-muted-foreground">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{project.views.toLocaleString()} {tr("views")}</span>
          <span className="flex items-center gap-1"><FlaskConical className="h-3.5 w-3.5" />{project.stage}</span>
          {project.hasDocuments && <span className="flex items-center gap-1"><FileText className="h-3.5 w-3.5" />{tr("docs")}</span>}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className={`flex-1 bg-transparent ${liked ? "text-red-500 border-red-500/40" : ""}`} onClick={() => onLike(project)}>
            <Heart className={`h-3.5 w-3.5 mr-1.5 ${liked ? "fill-current" : ""}`} />{project.likes}
          </Button>
          <Button variant="outline" size="sm" className={`flex-1 bg-transparent ${following ? "text-accent border-accent/40" : ""}`} onClick={() => onFollow(project)}>
            <Shield className="h-3.5 w-3.5 mr-1.5" />{following ? tr("following") : tr("follow")}
          </Button>
          <Button variant="outline" size="sm" className="flex-1 bg-transparent" onClick={() => onShare(project)}>
            <Share2 className="h-3.5 w-3.5 mr-1.5" />{tr("share")}
          </Button>
        </div>

        {/* Share via QR */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="bg-transparent text-xs" onClick={() => setShowQr((v) => !v)}>
              <QrCodeIcon className="h-3.5 w-3.5 mr-1.5" />{tr("shareQr")}
            </Button>
            <Button variant="ghost" size="sm" className={`bg-transparent text-xs ${compareActive ? "text-accent" : ""}`} onClick={() => onToggleCompare(project)}>
              <GitCompare className="h-3.5 w-3.5 mr-1.5" />{compareActive ? tr("inCompare") : tr("addToCompare")}
            </Button>
          </div>
          {showQr && (
            <div className="flex flex-col items-center gap-2 pb-1">
              <QrCode value={link} />
              <p className="text-[10px] text-muted-foreground text-center max-w-[200px]">{tr("scanToOpen")}</p>
            </div>
          )}
        </div>

        {/* Similar */}
        <div className="space-y-2 pt-1 border-t border-border/50">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{tr("similar")}</p>
          {similar.length === 0 ? (
            <p className="text-xs text-muted-foreground">{tr("noSimilar")}</p>
          ) : (
            <div className="space-y-2">
              {similar.map((p) => (
                <Card key={p.id} className="cursor-pointer hover:border-accent/50 transition-colors" onClick={() => onSelect(p)}>
                  <CardContent className="py-2.5 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 shrink-0">
                      <PlayCircle className="h-4 w-4 text-accent" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{language === "ar" && p.nameAr ? p.nameAr : p.name}</p>
                      <p className="text-[10px] text-muted-foreground">{p.impact}% {tr("impact")} · {p.likes} ♥</p>
                    </div>
                    <Badge variant="outline" className={`${classColor(p.classification)} text-[10px]`}>{p.classification}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
