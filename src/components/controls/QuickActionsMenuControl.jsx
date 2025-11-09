import { useState } from 'react'
import {
  Check,
  Phone,
  Mail,
  Calendar,
  FileText,
  DollarSign,
  UserPlus,
  MessageSquare,
  Send
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const QUICK_ACTIONS = [
  {
    id: 'call',
    label: 'Log Call',
    description: 'Record phone conversation',
    icon: Phone,
    color: 'bg-blue-500/10 text-blue-600',
    badge: null,
  },
  {
    id: 'email',
    label: 'Send Email',
    description: 'Compose and send email',
    icon: Mail,
    color: 'bg-purple-500/10 text-purple-600',
    badge: null,
  },
  {
    id: 'meeting',
    label: 'Schedule Meeting',
    description: 'Book calendar appointment',
    icon: Calendar,
    color: 'bg-green-500/10 text-green-600',
    badge: '3 slots',
  },
  {
    id: 'note',
    label: 'Add Note',
    description: 'Quick note or update',
    icon: FileText,
    color: 'bg-orange-500/10 text-orange-600',
    badge: null,
  },
  {
    id: 'quote',
    label: 'Create Quote',
    description: 'Generate price quote',
    icon: DollarSign,
    color: 'bg-yellow-500/10 text-yellow-600',
    badge: null,
  },
  {
    id: 'contact',
    label: 'Add Contact',
    description: 'New stakeholder',
    icon: UserPlus,
    color: 'bg-indigo-500/10 text-indigo-600',
    badge: null,
  },
  {
    id: 'sms',
    label: 'Send SMS',
    description: 'Text message',
    icon: MessageSquare,
    color: 'bg-pink-500/10 text-pink-600',
    badge: 'New',
  },
  {
    id: 'proposal',
    label: 'Send Proposal',
    description: 'Formal proposal document',
    icon: Send,
    color: 'bg-teal-500/10 text-teal-600',
    badge: null,
  },
]

export function QuickActionsMenuControl() {
  const [selectedAction, setSelectedAction] = useState(null)
  const [executingAction, setExecutingAction] = useState(null)

  const handleAction = (actionId) => {
    setSelectedAction(actionId)
    setExecutingAction(actionId)

    setTimeout(() => {
      setExecutingAction(null)
      setTimeout(() => {
        setSelectedAction(null)
      }, 2000)
    }, 1000)
  }

  const completedAction = QUICK_ACTIONS.find(a => a.id === selectedAction && !executingAction)

  if (completedAction) {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Action Completed</p>
            <p className="text-xs text-muted-foreground">
              {completedAction.label} • {completedAction.description}
            </p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common tasks for this opportunity</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon
            const isExecuting = executingAction === action.id

            return (
              <button
                key={action.id}
                onClick={() => handleAction(action.id)}
                disabled={isExecuting}
                className={cn(
                  "relative flex flex-col items-start gap-2 p-3 rounded-lg border transition-all duration-[250ms] text-left",
                  "border-border hover:border-primary hover:bg-primary/5",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  isExecuting && "border-primary bg-primary/5 animate-pulse"
                )}
              >
                {/* Badge */}
                {action.badge && !isExecuting && (
                  <Badge className="absolute top-2 right-2 text-xs py-0 px-1.5 h-4">
                    {action.badge}
                  </Badge>
                )}

                {/* Icon */}
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-[250ms]",
                  action.color
                )}>
                  <Icon className="w-4 h-4" />
                </div>

                {/* Label */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-0.5">
                    {action.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {action.description}
                  </p>
                </div>

                {/* Loading indicator */}
                {isExecuting && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-lg">
                    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
