import { useState } from 'react'
import { Check, X, AlertTriangle, FileText, DollarSign, Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'

export function WaiverApprovalCardControl() {
  const [state, setState] = useState('pending') // pending | approving | rejecting | approved | rejected
  const [reason, setReason] = useState('')

  const waiverRequest = {
    type: 'Discount Approval',
    requestedBy: 'Sarah Johnson',
    opportunity: 'Acme Corp - CRM Enterprise',
    amount: '$50,000',
    discount: '15%',
    reason: 'Strategic account with high growth potential. Competitor offering 20% discount. Customer committed to 3-year contract if we match pricing.',
    requestDate: '2024-01-15 10:30 AM',
  }

  const handleApprove = () => {
    setState('approving')
    setTimeout(() => {
      setState('approved')
    }, 1000)
  }

  const handleReject = () => {
    setState('rejecting')
    setTimeout(() => {
      setState('rejected')
    }, 1000)
  }

  // Success state
  if (state === 'approved') {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Waiver Approved</p>
            <p className="text-xs text-muted-foreground">
              15% discount approved for {waiverRequest.opportunity}
            </p>
          </div>
        </div>
      </Card>
    )
  }

  // Rejected state
  if (state === 'rejected') {
    return (
      <Card className="border-error bg-error/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-error flex items-center justify-center">
            <X className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-error mb-1">Waiver Rejected</p>
            <p className="text-xs text-muted-foreground">
              Request sent back to {waiverRequest.requestedBy}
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
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              Approval Required
            </CardTitle>
            <CardDescription>Manager approval needed to proceed</CardDescription>
          </div>
          <Badge variant="warning" className="text-xs">Urgent</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {/* Request type */}
          <div className="p-3 rounded-lg bg-warning/10 border border-warning/30">
            <p className="text-xs font-medium text-muted-foreground mb-1">Request Type</p>
            <p className="text-sm font-medium text-foreground">{waiverRequest.type}</p>
          </div>

          {/* Opportunity details */}
          <div className="space-y-2">
            <div className="flex items-start gap-3 p-2 rounded bg-muted/30">
              <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground">Opportunity</p>
                <p className="text-sm text-foreground">{waiverRequest.opportunity}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-start gap-2 p-2 rounded bg-muted/30">
                <DollarSign className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Deal Size</p>
                  <p className="text-sm font-medium text-foreground">{waiverRequest.amount}</p>
                </div>
              </div>

              <div className="flex items-start gap-2 p-2 rounded bg-muted/30">
                <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Discount</p>
                  <p className="text-sm font-medium text-warning">{waiverRequest.discount}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Reason */}
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">Justification</p>
            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <p className="text-xs text-foreground leading-relaxed">
                {waiverRequest.reason}
              </p>
            </div>
          </div>

          {/* Request metadata */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground pt-2 border-t border-border">
            <div className="flex items-center gap-1">
              <span>Requested by:</span>
              <span className="font-medium text-foreground">{waiverRequest.requestedBy}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{waiverRequest.requestDate}</span>
            </div>
          </div>

          {/* Optional rejection reason */}
          {state === 'rejecting' && (
            <div className="pt-2">
              <label className="text-xs font-medium text-muted-foreground mb-2 block">
                Rejection Reason (Optional)
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain why this request is being rejected..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={3}
              />
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        <Button
          variant="outline"
          onClick={handleReject}
          loading={state === 'rejecting'}
          disabled={state === 'approving' || state === 'rejecting'}
          className="flex-1 text-error border-error hover:bg-error/10"
        >
          <X className="w-4 h-4 mr-1" />
          {state === 'rejecting' ? 'Rejecting...' : 'Reject'}
        </Button>
        <Button
          onClick={handleApprove}
          loading={state === 'approving'}
          disabled={state === 'approving' || state === 'rejecting'}
          className="flex-1"
        >
          <Check className="w-4 h-4 mr-1" />
          {state === 'approving' ? 'Approving...' : 'Approve'}
        </Button>
      </CardFooter>
    </Card>
  )
}
