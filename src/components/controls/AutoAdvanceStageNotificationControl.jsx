import { useState, useEffect } from 'react'
import { Check, TrendingUp, Clock, ChevronRight, X } from 'lucide-react'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

export function AutoAdvanceStageNotificationControl() {
  const [state, setState] = useState('countdown') // countdown | advancing | success | dismissed
  const [countdown, setCountdown] = useState(5)

  const advancement = {
    from: 'Proposal Sent',
    to: 'Negotiation',
    reason: 'All stage requirements completed',
    trigger: 'Proposal viewed 3 times, pricing questions answered',
  }

  useEffect(() => {
    if (state === 'countdown' && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (state === 'countdown' && countdown === 0) {
      setState('advancing')
      setTimeout(() => {
        setState('success')
      }, 1500)
    }
  }, [state, countdown])

  const handleCancel = () => {
    setState('dismissed')
  }

  const handleAdvanceNow = () => {
    setState('advancing')
    setTimeout(() => {
      setState('success')
    }, 1500)
  }

  // Dismissed state
  if (state === 'dismissed') {
    return null
  }

  // Success state
  if (state === 'success') {
    return (
      <Card className="border-success bg-success/5 animate-in fade-in duration-300">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Stage Advanced</p>
            <p className="text-xs text-muted-foreground">
              Opportunity moved to <span className="font-medium text-foreground">{advancement.to}</span>
            </p>
          </div>
        </div>
      </Card>
    )
  }

  // Advancing state
  if (state === 'advancing') {
    return (
      <Card className="border-primary bg-primary/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-primary mb-1">Advancing Stage...</p>
            <p className="text-xs text-muted-foreground">
              Moving from {advancement.from} to {advancement.to}
            </p>
          </div>
        </div>
      </Card>
    )
  }

  // Countdown state
  return (
    <Card className="border-warning bg-warning/5 animate-in slide-in-from-top duration-300">
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Countdown circle */}
          <div className="shrink-0 w-10 h-10 rounded-full bg-warning flex items-center justify-center relative">
            <div className="absolute inset-0 rounded-full">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 40 40">
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.3)"
                  strokeWidth="2"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="113"
                  strokeDashoffset={113 * (1 - countdown / 5)}
                  className="transition-all duration-1000 ease-linear"
                />
              </svg>
            </div>
            <span className="text-sm font-bold text-white relative z-10">{countdown}</span>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <p className="text-sm font-medium text-foreground">Auto-Advancing Stage</p>
              <button
                onClick={handleCancel}
                className="shrink-0 p-1 hover:bg-muted rounded transition-colors"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>
            </div>

            <div className="flex items-center gap-2 mb-2">
              <Badge className="text-xs">{advancement.from}</Badge>
              <ChevronRight className="w-3 h-3 text-muted-foreground" />
              <Badge variant="primary" className="text-xs">{advancement.to}</Badge>
            </div>

            <p className="text-xs text-muted-foreground mb-2">
              {advancement.reason}
            </p>

            <div className="flex items-start gap-2 p-2 rounded-lg bg-background/50 border border-border">
              <Clock className="w-3 h-3 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground">
                {advancement.trigger}
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-3">
          <Button
            size="sm"
            variant="outline"
            onClick={handleCancel}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleAdvanceNow}
            className="flex-1"
          >
            Advance Now
          </Button>
        </div>
      </div>
    </Card>
  )
}
