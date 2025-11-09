import { useState, useEffect } from 'react'
import { Mail, Check, Loader2, FileText, Calendar, Tag } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const EMAIL_DATA = {
  from: 'sarah@acme.com',
  subject: 'Re: Proposal Review - Next Steps',
  date: '2024-01-15 10:23 AM',
  snippet: 'Thanks for the detailed proposal. Our team has reviewed it and we\'d like to schedule a call...',
}

const PARSING_STEPS = [
  { id: 'detect', label: 'Email detected', icon: Mail },
  { id: 'parse', label: 'Parsing content', icon: FileText },
  { id: 'extract', label: 'Extracting metadata', icon: Tag },
  { id: 'schedule', label: 'Detecting intent', icon: Calendar },
]

export function EmailIngestAnimationControl() {
  const [state, setState] = useState('idle') // idle | processing | complete
  const [currentStep, setCurrentStep] = useState(-1)

  useEffect(() => {
    if (state === 'processing') {
      let step = 0
      const interval = setInterval(() => {
        if (step < PARSING_STEPS.length) {
          setCurrentStep(step)
          step++
        } else {
          clearInterval(interval)
          setTimeout(() => {
            setState('complete')
          }, 500)
        }
      }, 800)

      return () => clearInterval(interval)
    }
  }, [state])

  const handleStart = () => {
    setState('processing')
    setCurrentStep(-1)
  }

  const handleReset = () => {
    setState('idle')
    setCurrentStep(-1)
  }

  if (state === 'complete') {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Email Processed</p>
            <p className="text-xs text-muted-foreground mb-3">
              Follow-up activity created for {EMAIL_DATA.from}
            </p>
            <button
              onClick={handleReset}
              className="text-xs text-primary hover:underline"
            >
              Process another email
            </button>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Email Intelligence</CardTitle>
        <CardDescription>Real-time email parsing and activity creation</CardDescription>
      </CardHeader>

      <CardContent>
        {/* Email preview */}
        <div className="mb-4 p-3 rounded-lg bg-muted/30 border border-border">
          <div className="flex items-start gap-2 mb-2">
            <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-foreground">{EMAIL_DATA.from}</p>
              <p className="text-xs text-muted-foreground">{EMAIL_DATA.date}</p>
            </div>
            <Badge variant="primary" className="text-xs">Inbound</Badge>
          </div>
          <p className="text-sm font-medium text-foreground mb-1">{EMAIL_DATA.subject}</p>
          <p className="text-xs text-muted-foreground line-clamp-2">{EMAIL_DATA.snippet}</p>
        </div>

        {/* Processing steps */}
        {state === 'processing' && (
          <div className="space-y-2 mb-4">
            {PARSING_STEPS.map((step, index) => {
              const isActive = index === currentStep
              const isComplete = index < currentStep
              const Icon = step.icon

              return (
                <div
                  key={step.id}
                  className={cn(
                    "flex items-center gap-3 p-2 rounded-lg transition-all duration-[250ms]",
                    isActive && "bg-primary/10 border border-primary",
                    isComplete && "bg-success/5",
                    !isActive && !isComplete && "opacity-40"
                  )}
                >
                  <div className={cn(
                    "shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-[250ms]",
                    isComplete && "bg-success",
                    isActive && "bg-primary",
                    !isActive && !isComplete && "bg-muted"
                  )}>
                    {isComplete ? (
                      <Check className="w-3 h-3 text-white" />
                    ) : isActive ? (
                      <Loader2 className="w-3 h-3 text-white animate-spin" />
                    ) : (
                      <Icon className="w-3 h-3 text-muted-foreground" />
                    )}
                  </div>
                  <p className={cn(
                    "text-sm transition-colors duration-[250ms]",
                    (isActive || isComplete) ? "text-foreground font-medium" : "text-muted-foreground"
                  )}>
                    {step.label}
                  </p>
                </div>
              )
            })}
          </div>
        )}

        {/* Action button */}
        {state === 'idle' && (
          <button
            onClick={handleStart}
            className="w-full py-2 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:opacity-90 transition-opacity touch-target"
          >
            Process Email
          </button>
        )}
      </CardContent>
    </Card>
  )
}
