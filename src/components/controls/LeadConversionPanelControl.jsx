import { useState } from 'react'
import { Check, Building2, User, Mail, AlertCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { Skeleton } from '../ui/Skeleton'

export function LeadConversionPanelControl() {
  const [state, setState] = useState('ready') // loading | ready | converting | success | error
  const [missingInfo, setMissingInfo] = useState([])

  const leadData = {
    name: 'Sarah Johnson',
    company: 'Acme Corp',
    email: 'sarah@acme.com',
    phone: '+1 (555) 123-4567',
    productInterest: 'CRM Professional',
    score: 85,
  }

  const handleConvert = () => {
    setState('converting')
    setTimeout(() => {
      setState('success')
    }, 1500)
  }

  // Loading state
  if (state === 'loading') {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-48 mt-2" />
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        </CardContent>
      </Card>
    )
  }

  // Success state
  if (state === 'success') {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Opportunity Created</p>
            <p className="text-xs text-muted-foreground">
              {leadData.name} converted to opportunity • {leadData.company}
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
            <CardTitle>Convert to Opportunity</CardTitle>
            <CardDescription>Review lead information before converting</CardDescription>
          </div>
          <Badge variant="primary">Score: {leadData.score}</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {/* Contact info */}
          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border">
            <User className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground mb-0.5">Contact</p>
              <p className="text-sm font-medium text-foreground">{leadData.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <Mail className="w-3 h-3 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">{leadData.email}</p>
              </div>
            </div>
          </div>

          {/* Company info */}
          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border">
            <Building2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-muted-foreground mb-0.5">Company</p>
              <p className="text-sm font-medium text-foreground">{leadData.company}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Interested in: {leadData.productInterest}
              </p>
            </div>
          </div>

          {/* Missing info warning */}
          {missingInfo.length > 0 && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-warning/10 border border-warning/30">
              <AlertCircle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-medium text-warning mb-1">Missing information</p>
                <p className="text-xs text-muted-foreground">
                  Budget and timeline not specified
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleConvert}
          loading={state === 'converting'}
          disabled={state === 'converting'}
          className="w-full"
        >
          {state === 'converting' ? 'Converting...' : 'Convert to Opportunity'}
        </Button>
      </CardFooter>
    </Card>
  )
}
