import { useState } from 'react'
import { Check, Info } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

const QUALIFICATION_CRITERIA = [
  { id: 'budget', label: 'Budget confirmed', description: 'Has allocated budget for the solution' },
  { id: 'authority', label: 'Decision maker identified', description: 'Connected with person who can sign' },
  { id: 'need', label: 'Business need validated', description: 'Clear pain point or requirement' },
  { id: 'timeline', label: 'Timeline established', description: 'Target implementation date set' },
]

export function LeadQualificationChecklistControl() {
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState({})
  const [qualified, setQualified] = useState(false)

  const handleToggle = (id) => {
    setCompleted(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const completedCount = Object.values(completed).filter(Boolean).length
  const totalCount = QUALIFICATION_CRITERIA.length
  const completionPercentage = Math.round((completedCount / totalCount) * 100)
  const isAllCompleted = completedCount === totalCount

  const handleQualify = () => {
    setLoading(true)
    setTimeout(() => {
      setQualified(true)
      setLoading(false)
    }, 1200)
  }

  if (qualified) {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Lead Qualified</p>
            <p className="text-xs text-muted-foreground">
              All BANT criteria met • Ready to convert to opportunity
            </p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Lead Qualification</CardTitle>
            <CardDescription>BANT Framework • {completedCount}/{totalCount} criteria met</CardDescription>
          </div>
          <span className="text-xs font-medium text-primary">{completionPercentage}%</span>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-[250ms]"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-2">
          {QUALIFICATION_CRITERIA.map((criterion) => {
            const isChecked = completed[criterion.id]

            return (
              <button
                key={criterion.id}
                onClick={() => handleToggle(criterion.id)}
                className="w-full flex items-start gap-3 p-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all duration-[250ms] text-left"
              >
                {/* Checkbox */}
                <div
                  className={cn(
                    "shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-[250ms]",
                    isChecked
                      ? "bg-primary border-primary"
                      : "border-border bg-background"
                  )}
                >
                  {isChecked && <Check className="w-3 h-3 text-white" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm font-medium transition-colors duration-[250ms]",
                    isChecked ? "text-muted-foreground line-through" : "text-foreground"
                  )}>
                    {criterion.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {criterion.description}
                  </p>
                </div>

                {/* Info icon */}
                <Info className="shrink-0 w-4 h-4 text-muted-foreground" />
              </button>
            )
          })}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleQualify}
          loading={loading}
          disabled={!isAllCompleted || loading}
          className="w-full"
        >
          {loading ? 'Qualifying Lead...' : 'Mark as Qualified'}
        </Button>
      </CardFooter>
    </Card>
  )
}
