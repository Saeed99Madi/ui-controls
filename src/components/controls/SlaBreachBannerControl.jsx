import { useState } from 'react'
import { AlertTriangle, Clock, X, TrendingUp, Bell } from 'lucide-react'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const SLA_WARNING = {
  type: 'approaching', // approaching | breached
  stage: 'Proposal Sent',
  daysInStage: 6,
  slaLimit: 7,
  opportunityName: 'Acme Corp - CRM Enterprise',
  dealValue: '$50,000',
  actions: [
    'Send follow-up email',
    'Schedule discovery call',
    'Escalate to manager',
  ],
}

export function SlaBreachBannerControl() {
  const [dismissed, setDismissed] = useState(false)
  const [takingAction, setTakingAction] = useState(false)

  const handleTakeAction = () => {
    setTakingAction(true)
    setTimeout(() => {
      setDismissed(true)
    }, 1500)
  }

  const handleDismiss = () => {
    setDismissed(true)
  }

  if (dismissed) {
    return null
  }

  const isBreached = SLA_WARNING.type === 'breached'
  const daysRemaining = SLA_WARNING.slaLimit - SLA_WARNING.daysInStage
  const progressPercentage = (SLA_WARNING.daysInStage / SLA_WARNING.slaLimit) * 100

  return (
    <Card
      className={cn(
        "border-2 animate-in slide-in-from-top duration-300",
        isBreached
          ? "border-error bg-error/5"
          : "border-warning bg-warning/5"
      )}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Icon with pulse animation */}
          <div className={cn(
            "shrink-0 w-10 h-10 rounded-full flex items-center justify-center relative",
            isBreached ? "bg-error" : "bg-warning"
          )}>
            {isBreached ? (
              <>
                <AlertTriangle className="w-5 h-5 text-white" />
                <span className="absolute -top-1 -right-1">
                  <span className="flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-error"></span>
                  </span>
                </span>
              </>
            ) : (
              <>
                <Clock className="w-5 h-5 text-white" />
                <span className="absolute -top-1 -right-1">
                  <span className="flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-warning opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-warning"></span>
                  </span>
                </span>
              </>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <p className={cn(
                  "text-sm font-medium",
                  isBreached ? "text-error" : "text-warning"
                )}>
                  {isBreached ? 'SLA Breached!' : 'SLA Warning'}
                </p>
                <Badge
                  variant={isBreached ? 'error' : 'warning'}
                  className="text-xs"
                >
                  {isBreached ? 'Overdue' : `${daysRemaining}d remaining`}
                </Badge>
              </div>
              <button
                onClick={handleDismiss}
                className="shrink-0 p-1 hover:bg-muted rounded transition-colors"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>
            </div>

            <p className="text-xs text-muted-foreground mb-2">
              <span className="font-medium text-foreground">{SLA_WARNING.opportunityName}</span> has been in{' '}
              <span className="font-medium">{SLA_WARNING.stage}</span> for{' '}
              <span className={cn(
                "font-medium",
                isBreached ? "text-error" : "text-warning"
              )}>
                {SLA_WARNING.daysInStage} days
              </span>
              {' '}(limit: {SLA_WARNING.slaLimit} days)
            </p>

            {/* Progress bar */}
            <div className="mb-3">
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full transition-all duration-[250ms]",
                    isBreached ? "bg-error" : "bg-warning"
                  )}
                  style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                />
              </div>
            </div>

            {/* Opportunity details */}
            <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                <span>Deal value: {SLA_WARNING.dealValue}</span>
              </div>
              <div className="flex items-center gap-1">
                <Bell className="w-3 h-3" />
                <span>High priority</span>
              </div>
            </div>

            {/* Suggested actions */}
            <div className="mb-3">
              <p className="text-xs font-medium text-foreground mb-1.5">Suggested Actions:</p>
              <div className="space-y-1">
                {SLA_WARNING.actions.map((action, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <div className="w-1 h-1 rounded-full bg-muted-foreground" />
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleTakeAction}
                loading={takingAction}
                disabled={takingAction}
                className={cn(
                  "flex-1",
                  isBreached && "bg-error hover:bg-error/90"
                )}
              >
                {takingAction ? 'Creating Task...' : 'Take Action'}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleDismiss}
                disabled={takingAction}
                className="flex-1"
              >
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
