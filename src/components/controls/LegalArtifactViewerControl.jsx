import { useState } from 'react'
import { FileText, Download, ExternalLink, Clock, User, CheckCircle, AlertCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const DOCUMENT = {
  name: 'Master Service Agreement - Acme Corp',
  type: 'MSA',
  version: 'v2.1',
  size: '2.4 MB',
  pages: 24,
  signedBy: 'Sarah Johnson (Acme Corp)',
  signedDate: '2024-01-15 10:30 AM',
  uploadedBy: 'Mike Rodriguez',
  uploadedDate: '2024-01-14 03:45 PM',
  status: 'signed',
  clauses: [
    { id: '1', title: 'Term and Termination', page: 3, status: 'standard' },
    { id: '2', title: 'Payment Terms', page: 8, status: 'custom' },
    { id: '3', title: 'Liability Cap', page: 12, status: 'custom' },
    { id: '4', title: 'Data Protection', page: 15, status: 'standard' },
    { id: '5', title: 'Intellectual Property', page: 18, status: 'standard' },
  ],
}

export function LegalArtifactViewerControl() {
  const [selectedClause, setSelectedClause] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleDownload = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  const customClausesCount = DOCUMENT.clauses.filter(c => c.status === 'custom').length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-sm">{DOCUMENT.name}</CardTitle>
            <CardDescription>Legal document viewer</CardDescription>
          </div>
          <Badge
            variant={DOCUMENT.status === 'signed' ? 'success' : 'warning'}
            className="text-xs shrink-0"
          >
            {DOCUMENT.status === 'signed' ? 'Signed' : 'Pending'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {/* Document preview area */}
          <div className="relative aspect-[8.5/11] rounded-lg border-2 border-dashed border-border bg-muted/30 flex items-center justify-center overflow-hidden">
            <div className="text-center">
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-sm font-medium text-foreground mb-1">{DOCUMENT.name}</p>
              <p className="text-xs text-muted-foreground">
                {DOCUMENT.pages} pages • {DOCUMENT.size}
              </p>
            </div>

            {/* Signed watermark */}
            {DOCUMENT.status === 'signed' && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="rotate-[-25deg] opacity-10">
                  <CheckCircle className="w-32 h-32 text-success" />
                </div>
              </div>
            )}
          </div>

          {/* Document metadata */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 rounded bg-muted/30">
              <p className="text-xs text-muted-foreground mb-0.5">Document Type</p>
              <p className="text-sm font-medium text-foreground">{DOCUMENT.type}</p>
            </div>
            <div className="p-2 rounded bg-muted/30">
              <p className="text-xs text-muted-foreground mb-0.5">Version</p>
              <p className="text-sm font-medium text-foreground">{DOCUMENT.version}</p>
            </div>
          </div>

          {/* Signing information */}
          {DOCUMENT.status === 'signed' && (
            <div className="p-3 rounded-lg bg-success/10 border border-success/30">
              <div className="flex items-start gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-success mb-1">Digitally Signed</p>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      <span>{DOCUMENT.signedBy}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{DOCUMENT.signedDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Key clauses */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-foreground">Key Clauses</p>
              {customClausesCount > 0 && (
                <Badge className="text-xs">{customClausesCount} custom</Badge>
              )}
            </div>

            <div className="space-y-1.5">
              {DOCUMENT.clauses.map((clause) => (
                <button
                  key={clause.id}
                  onClick={() => setSelectedClause(clause.id === selectedClause ? null : clause.id)}
                  className={cn(
                    "w-full flex items-center gap-2 p-2 rounded-lg border transition-all duration-[250ms] text-left",
                    selectedClause === clause.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 hover:bg-muted/50"
                  )}
                >
                  <div className={cn(
                    "shrink-0 w-6 h-6 rounded flex items-center justify-center text-xs font-medium",
                    clause.status === 'custom'
                      ? "bg-warning/10 text-warning"
                      : "bg-muted text-muted-foreground"
                  )}>
                    {clause.page}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground">{clause.title}</p>
                  </div>

                  {clause.status === 'custom' && (
                    <AlertCircle className="w-3 h-3 text-warning shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleDownload}
              loading={loading}
              className="flex-1"
            >
              <Download className="w-3 h-3 mr-1" />
              Download
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              Open Full View
            </Button>
          </div>

          {/* Metadata footer */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground pt-2 border-t border-border">
            <div className="flex items-center gap-1">
              <span>Uploaded by:</span>
              <span className="font-medium text-foreground">{DOCUMENT.uploadedBy}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{DOCUMENT.uploadedDate}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
