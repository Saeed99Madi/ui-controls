import { useState } from 'react'
import { Check, X, AlertCircle, FileText, Clock, CheckCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const CHECKLIST_ITEMS = [
  {
    id: '1',
    title: 'NDA Signed',
    completedBy: 'Sarah Johnson',
    completedDate: '2024-01-15 10:30 AM',
    evidence: 'nda-acme-corp-signed.pdf',
    status: 'pending_validation',
  },
  {
    id: '2',
    title: 'Technical Requirements Documented',
    completedBy: 'Mike Chen',
    completedDate: '2024-01-15 11:45 AM',
    evidence: 'tech-requirements-v2.docx',
    status: 'pending_validation',
  },
  {
    id: '3',
    title: 'Budget Approval Received',
    completedBy: 'Sarah Johnson',
    completedDate: '2024-01-15 09:15 AM',
    evidence: 'budget-approval-email.pdf',
    status: 'pending_validation',
  },
]

export function ChecklistValidationPanelControl() {
  const [items, setItems] = useState(CHECKLIST_ITEMS)
  const [loading, setLoading] = useState(null)
  const [allValidated, setAllValidated] = useState(false)

  const handleValidate = (itemId, isApproved) => {
    setLoading(itemId)
    setTimeout(() => {
      setItems(prev => prev.map(item =>
        item.id === itemId
          ? { ...item, status: isApproved ? 'approved' : 'rejected' }
          : item
      ))
      setLoading(null)

      // Check if all items are validated
      const allDone = items.every(item =>
        item.id === itemId
          ? isApproved
          : item.status === 'approved'
      )
      if (allDone) {
        setTimeout(() => setAllValidated(true), 500)
      }
    }, 800)
  }

  const pendingCount = items.filter(i => i.status === 'pending_validation').length
  const approvedCount = items.filter(i => i.status === 'approved').length
  const rejectedCount = items.filter(i => i.status === 'rejected').length

  if (allValidated) {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">All Items Validated</p>
            <p className="text-xs text-muted-foreground">
              {approvedCount} items approved • Legal stage checklist complete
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
            <CardTitle>Manager Validation Required</CardTitle>
            <CardDescription>Review and approve completed checklist items</CardDescription>
          </div>
          <div className="flex gap-2">
            {pendingCount > 0 && (
              <Badge variant="warning" className="text-xs">{pendingCount} pending</Badge>
            )}
            {approvedCount > 0 && (
              <Badge variant="success" className="text-xs">{approvedCount} approved</Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {items.map((item) => {
            const isLoading = loading === item.id
            const isPending = item.status === 'pending_validation'
            const isApproved = item.status === 'approved'
            const isRejected = item.status === 'rejected'

            return (
              <div
                key={item.id}
                className={cn(
                  "p-3 rounded-lg border transition-all duration-[250ms]",
                  isPending && "border-warning/30 bg-warning/5",
                  isApproved && "border-success/30 bg-success/5",
                  isRejected && "border-error/30 bg-error/5"
                )}
              >
                {/* Header with status */}
                <div className="flex items-start gap-2 mb-2">
                  <div className={cn(
                    "shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-[250ms]",
                    isPending && "bg-warning/20",
                    isApproved && "bg-success",
                    isRejected && "bg-error"
                  )}>
                    {isApproved && <Check className="w-3 h-3 text-white" />}
                    {isRejected && <X className="w-3 h-3 text-white" />}
                    {isPending && <AlertCircle className="w-3 h-3 text-warning" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    {isApproved && (
                      <p className="text-xs text-success mt-0.5">Approved by manager</p>
                    )}
                    {isRejected && (
                      <p className="text-xs text-error mt-0.5">Rejected - needs revision</p>
                    )}
                  </div>
                </div>

                {/* Completion info */}
                <div className="ml-8 space-y-2">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      <span>{item.completedBy}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{item.completedDate}</span>
                    </div>
                  </div>

                  {/* Evidence file */}
                  <div className="flex items-center gap-2 p-2 rounded bg-muted/30 border border-border">
                    <FileText className="w-3 h-3 text-primary shrink-0" />
                    <span className="text-xs text-foreground flex-1 truncate">{item.evidence}</span>
                    <button className="text-xs text-primary hover:underline">View</button>
                  </div>

                  {/* Action buttons */}
                  {isPending && (
                    <div className="flex gap-2 pt-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleValidate(item.id, true)}
                        loading={isLoading}
                        disabled={isLoading}
                        className="flex-1"
                      >
                        <Check className="w-3 h-3 mr-1" />
                        {isLoading ? 'Approving...' : 'Approve'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleValidate(item.id, false)}
                        loading={isLoading}
                        disabled={isLoading}
                        className="flex-1 text-error border-error hover:bg-error/10"
                      >
                        <X className="w-3 h-3 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>

      {rejectedCount > 0 && (
        <CardFooter className="flex-col">
          <div className="w-full flex items-start gap-2 p-3 rounded-lg bg-error/10 border border-error/30">
            <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs font-medium text-error mb-1">Action Required</p>
              <p className="text-xs text-muted-foreground">
                {rejectedCount} item{rejectedCount > 1 ? 's' : ''} rejected. Team members will be notified to resubmit.
              </p>
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  )
}
