'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, Upload, Eye, Globe, Shield, Sparkles, CheckCircle } from 'lucide-react'
import { t, type Lang } from '@/lib/i18n'

export function OnboardingHelp({ onComplete, language = 'en' }: { onComplete: () => void; language?: Lang }) {
  const tr = (k: Parameters<typeof t>[1]) => t(language, k)

  const steps = [
    { icon: Shield, title: tr('onbAuthTitle'), desc: tr('onbAuthDesc') },
    { icon: Search, title: tr('onbDiscoverTitle'), desc: tr('onbDiscoverDesc') },
    { icon: Upload, title: tr('onbSubmitTitle'), desc: tr('onbSubmitDesc') },
    { icon: Eye, title: tr('onbImpactTitle'), desc: tr('onbImpactDesc') },
    { icon: Globe, title: tr('onbRadarTitle'), desc: tr('onbRadarDesc') },
  ]

  return (
    <div className="space-y-4 p-1">
      <Card className="bg-gradient-to-br from-accent/10 to-primary/5 border-accent/20">
        <CardHeader>
          <div className="flex items-center gap-2 mb-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-lg">{tr('onbWelcome')}</CardTitle>
              <CardDescription className="text-xs">{tr('onbSubtitle')}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 flex-shrink-0">
                    <Icon className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-0.5">{s.title}</h4>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-3 border-t border-border">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-xs font-medium">{tr('aiPowered')}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Badge variant="secondary" className="justify-center">{tr('multiLanguage')}</Badge>
              <Badge variant="secondary" className="justify-center">{tr('aiPowered')}</Badge>
              <Badge variant="secondary" className="justify-center">{tr('blockchainLogs').split('•')[0].trim()}</Badge>
              <Badge variant="secondary" className="justify-center">{tr('vrReady')}</Badge>
            </div>
          </div>

          <Button className="w-full" onClick={onComplete}>
            <CheckCircle className="h-4 w-4 mr-2" />
            {tr('getStarted')}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
