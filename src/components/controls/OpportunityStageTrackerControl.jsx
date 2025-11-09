import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const STAGES = [
  { id: 1, name: 'Qualification', probability: 10 },
  { id: 2, name: 'Presentation', probability: 25 },
  { id: 3, name: 'Proposal', probability: 50 },
  { id: 4, name: 'Negotiation', probability: 75 },
  { id: 5, name: 'Closed Won', probability: 100 },
]

export function OpportunityStageTrackerControl() {
  const [loading, setLoading] = useState(false)
  const [currentStageIndex, setCurrentStageIndex] = useState(1) // Start at Presentation

  const handleAdvance = () => {
    if (currentStageIndex >= STAGES.length - 1) return

    setLoading(true)
    setTimeout(() => {
      setCurrentStageIndex(prev => prev + 1)
      setLoading(false)
    }, 1200)
  }

  const currentStage = STAGES[currentStageIndex]
  const canAdvance = currentStageIndex < STAGES.length - 1

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Opportunity Progress</CardTitle>
            <CardDescription>Acme Corp - Annual Subscription</CardDescription>
          </div>
          <Badge variant="primary">{currentStage.probability}% Win</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {STAGES.map((stage, index) => {
            const isCompleted = index < currentStageIndex
            const isCurrent = index === currentStageIndex
            const isPending = index > currentStageIndex

            return (
              <div key={stage.id} className="flex items-center gap-3">
                {/* Stage indicator */}
                <div
                  className={cn(
                    "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-[250ms]",
                    isCompleted && "bg-success text-white",
                    isCurrent && "bg-primary text-white ring-4 ring-primary/20 scale-110",
                    isPending && "bg-muted text-muted-foreground"
                  )}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
                </div>

                {/* Stage info */}
                <div className="flex-1">
                  <p
                    className={cn(
                      "text-sm font-medium transition-colors duration-[250ms]",
                      isCurrent && "text-primary",
                      isCompleted && "text-muted-foreground line-through",
                      isPending && "text-muted-foreground"
                    )}
                  >
                    {stage.name}
                  </p>
                  {isCurrent && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      In progress • {stage.probability}% probability
                    </p>
                  )}
                </div>

                {/* Connector line */}
                {index < STAGES.length - 1 && (
                  <div
                    className={cn(
                      "w-px h-8 transition-colors duration-[250ms]",
                      isCompleted ? "bg-success" : "bg-border"
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </CardContent>

      {canAdvance && (
        <CardFooter>
          <Button
            onClick={handleAdvance}
            loading={loading}
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Advancing Stage...' : (
              <>
                Advance to {STAGES[currentStageIndex + 1].name}
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </CardFooter>
      )}

      {!canAdvance && (
        <CardFooter>
          <div className="w-full text-center py-2">
            <Badge variant="success" className="text-sm px-4 py-2">
              <Check className="w-4 h-4 mr-1" />
              Deal Won!
            </Badge>
          </div>
        </CardFooter>
      )}
    </Card>
  )
}
