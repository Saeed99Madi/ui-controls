import { useState } from 'react'
import { Check, Upload, FileText, X } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'

export function ChecklistItemCompletionCardControl() {
  const [state, setState] = useState('empty') // empty | loading | success
  const [file, setFile] = useState(null)

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleRemoveFile = () => {
    setFile(null)
  }

  const handleComplete = () => {
    setState('loading')
    setTimeout(() => {
      setState('success')
    }, 1000)
  }

  if (state === 'success') {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-8 h-8 rounded-full bg-success flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 pt-0.5">
            <p className="text-sm font-medium text-success mb-1">Item Completed</p>
            <p className="text-xs text-muted-foreground">
              NDA signed • Evidence: {file?.name || 'nda-signed.pdf'}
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
            <CardTitle className="text-sm">NDA Signed</CardTitle>
            <CardDescription>Checklist item • Legal stage</CardDescription>
          </div>
          <Badge variant="warning" className="text-xs">Required</Badge>
        </div>
      </CardHeader>

      <CardContent>
        {/* Evidence upload area */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground">
            Evidence
          </label>

          {file ? (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30 border border-border">
              <FileText className="w-4 h-4 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <button
                onClick={handleRemoveFile}
                className="shrink-0 p-1 hover:bg-muted rounded transition-colors"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-all duration-[250ms] cursor-pointer">
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                accept=".pdf,.doc,.docx"
              />
              <Upload className="w-5 h-5 text-muted-foreground" />
              <div className="text-center">
                <p className="text-xs font-medium text-foreground">Upload document</p>
                <p className="text-xs text-muted-foreground mt-0.5">PDF, DOC up to 10MB</p>
              </div>
            </label>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleComplete}
          loading={state === 'loading'}
          disabled={!file || state === 'loading'}
          className="w-full"
        >
          {state === 'loading' ? 'Completing...' : 'Mark as Complete'}
        </Button>
      </CardFooter>
    </Card>
  )
}
