import { useState } from 'react'
import { Sparkles, ThumbsUp, ThumbsDown, X, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const RECOMMENDATIONS = [
  {
    id: '1',
    type: 'action',
    priority: 'high',
    icon: AlertTriangle,
    title: 'Follow up on proposal',
    description: 'No response received in 3 days. Recommended action: send follow-up email or schedule call.',
    confidence: 92,
    reasoning: 'Similar opportunities showed 40% higher close rate with 3-day follow-up',
  },
  {
    id: '2',
    type: 'insight',
    priority: 'medium',
    icon: TrendingUp,
    title: 'Pricing optimization',
    description: 'Consider offering Enterprise tier at $299/month. Customer company size and budget align with this tier.',
    confidence: 85,
    reasoning: 'Based on company size (500+ employees) and indicated budget range',
  },
  {
    id: '3',
    type: 'success',
    priority: 'low',
    icon: CheckCircle,
    title: 'Strong engagement signals',
    description: 'Customer has viewed proposal 8 times and forwarded to 3 team members. High buying intent detected.',
    confidence: 94,
    reasoning: 'Engagement metrics exceed average by 3x',
  },
]

export function AgentRecommendationPanelControl() {
  const [recommendations, setRecommendations] = useState(RECOMMENDATIONS)
  const [feedback, setFeedback] = useState({})
  const [dismissed, setDismissed] = useState([])

  const handleFeedback = (id, isPositive) => {
    setFeedback(prev => ({ ...prev, [id]: isPositive }))
  }

  const handleDismiss = (id) => {
    setDismissed(prev => [...prev, id])
  }

  const visibleRecommendations = recommendations.filter(r => !dismissed.includes(r.id))

  if (visibleRecommendations.length === 0) {
    return (
      <Card className="border-muted">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">No recommendations</p>
            <p className="text-xs text-muted-foreground">
              All insights have been reviewed
            </p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start gap-2">
          <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="flex-1">
            <CardTitle>AI Recommendations</CardTitle>
            <CardDescription>Intelligent insights to move this opportunity forward</CardDescription>
          </div>
          <Badge variant="primary" className="text-xs">{visibleRecommendations.length} active</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {visibleRecommendations.map((rec) => {
            const Icon = rec.icon
            const hasFeedback = feedback[rec.id] !== undefined
            const priorityColors = {
              high: 'text-error',
              medium: 'text-warning',
              low: 'text-success',
            }

            return (
              <div
                key={rec.id}
                className={cn(
                  "relative p-3 rounded-lg border transition-all duration-[250ms]",
                  rec.priority === 'high' && "border-error/30 bg-error/5",
                  rec.priority === 'medium' && "border-warning/30 bg-warning/5",
                  rec.priority === 'low' && "border-success/30 bg-success/5",
                  hasFeedback && "opacity-60"
                )}
              >
                {/* Dismiss button */}
                <button
                  onClick={() => handleDismiss(rec.id)}
                  className="absolute top-2 right-2 p-1 hover:bg-muted rounded transition-colors"
                >
                  <X className="w-3 h-3 text-muted-foreground" />
                </button>

                {/* Header */}
                <div className="flex items-start gap-2 mb-2">
                  <div className={cn(
                    "shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                    rec.priority === 'high' && "bg-error/10",
                    rec.priority === 'medium' && "bg-warning/10",
                    rec.priority === 'low' && "bg-success/10"
                  )}>
                    <Icon className={cn("w-4 h-4", priorityColors[rec.priority])} />
                  </div>
                  <div className="flex-1 min-w-0 pr-6">
                    <p className="text-sm font-medium text-foreground mb-0.5">{rec.title}</p>
                    <p className="text-xs text-muted-foreground">{rec.description}</p>
                  </div>
                </div>

                {/* Confidence and reasoning */}
                <div className="ml-10 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Confidence:</span>
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full transition-all duration-[250ms]",
                          rec.priority === 'high' && "bg-error",
                          rec.priority === 'medium' && "bg-warning",
                          rec.priority === 'low' && "bg-success"
                        )}
                        style={{ width: `${rec.confidence}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground">{rec.confidence}%</span>
                  </div>

                  <p className="text-xs text-muted-foreground italic">
                    {rec.reasoning}
                  </p>

                  {/* Feedback buttons */}
                  {!hasFeedback && (
                    <div className="flex items-center gap-2 pt-2">
                      <span className="text-xs text-muted-foreground">Was this helpful?</span>
                      <button
                        onClick={() => handleFeedback(rec.id, true)}
                        className="p-1 hover:bg-success/10 rounded transition-colors group"
                      >
                        <ThumbsUp className="w-3 h-3 text-muted-foreground group-hover:text-success" />
                      </button>
                      <button
                        onClick={() => handleFeedback(rec.id, false)}
                        className="p-1 hover:bg-error/10 rounded transition-colors group"
                      >
                        <ThumbsDown className="w-3 h-3 text-muted-foreground group-hover:text-error" />
                      </button>
                    </div>
                  )}

                  {hasFeedback && (
                    <p className="text-xs text-success pt-2">
                      Thanks for your feedback!
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
