import { useState } from 'react'
import { ChevronDown, ChevronUp, Clock, User, TrendingUp, AlertCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const TIMELINE_EVENTS = [
  {
    id: '1',
    stage: 'Proposal Sent',
    date: '2024-01-15 10:30 AM',
    duration: '2 days',
    user: 'Alex Thompson',
    notes: 'Comprehensive proposal sent including pricing tiers and implementation timeline',
    status: 'current',
  },
  {
    id: '2',
    stage: 'Needs Analysis',
    date: '2024-01-13 02:15 PM',
    duration: '1 day',
    user: 'Sarah Chen',
    notes: 'Discovery call completed, identified 3 key pain points',
    status: 'completed',
  },
  {
    id: '3',
    stage: 'Qualification',
    date: '2024-01-12 09:00 AM',
    duration: '4 hours',
    user: 'Mike Rodriguez',
    notes: 'BANT criteria validated, budget confirmed at $50k',
    status: 'completed',
  },
  {
    id: '4',
    stage: 'Lead',
    date: '2024-01-11 03:45 PM',
    duration: '1 day',
    user: 'System',
    notes: 'Inbound lead from website contact form',
    status: 'completed',
  },
]

export function OpportunityStageHistoryTimelineControl() {
  const [expanded, setExpanded] = useState(true)
  const [selectedEvent, setSelectedEvent] = useState(null)

  const currentEvent = TIMELINE_EVENTS.find(e => e.status === 'current')

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Stage History</CardTitle>
            <CardDescription>Timeline of opportunity progression</CardDescription>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 hover:bg-muted rounded transition-colors"
          >
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        </div>

        {/* Current stage summary */}
        {!expanded && currentEvent && (
          <div className="mt-3 flex items-center gap-2">
            <Badge variant="primary" className="text-xs">{currentEvent.stage}</Badge>
            <span className="text-xs text-muted-foreground">{currentEvent.duration}</span>
          </div>
        )}
      </CardHeader>

      {expanded && (
        <CardContent>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-border" />

            {/* Timeline events */}
            <div className="space-y-4">
              {TIMELINE_EVENTS.map((event, index) => {
                const isExpanded = selectedEvent === event.id
                const isCurrent = event.status === 'current'
                const isCompleted = event.status === 'completed'

                return (
                  <div key={event.id} className="relative">
                    {/* Timeline dot */}
                    <div className={cn(
                      "absolute left-0 w-10 h-10 rounded-full border-4 border-background flex items-center justify-center transition-colors duration-[250ms]",
                      isCurrent && "bg-primary",
                      isCompleted && "bg-success"
                    )}>
                      {isCurrent ? (
                        <TrendingUp className="w-4 h-4 text-white" />
                      ) : (
                        <Clock className="w-3 h-3 text-white" />
                      )}
                    </div>

                    {/* Event card */}
                    <div className="ml-14">
                      <button
                        onClick={() => setSelectedEvent(isExpanded ? null : event.id)}
                        className={cn(
                          "w-full text-left p-3 rounded-lg border transition-all duration-[250ms]",
                          isCurrent && "border-primary bg-primary/5",
                          isCompleted && "border-border hover:border-primary/50 hover:bg-muted/50",
                          isExpanded && "bg-muted/50"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className="text-sm font-medium text-foreground">{event.stage}</p>
                          {isCurrent && (
                            <Badge variant="primary" className="text-xs">Current</Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            <span>{event.user}</span>
                          </div>
                        </div>

                        {/* Duration badge */}
                        <div className="mt-2">
                          <Badge className="text-xs">Duration: {event.duration}</Badge>
                        </div>

                        {/* Expanded notes */}
                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-border">
                            <p className="text-xs text-muted-foreground flex items-start gap-2">
                              <AlertCircle className="w-3 h-3 shrink-0 mt-0.5" />
                              <span>{event.notes}</span>
                            </p>
                          </div>
                        )}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
