import { useState } from 'react'
import { Upload, Check, FileText, X } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

export function ActivityCompletionCardControl() {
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
    }, 1200)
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
            <p className="text-sm font-medium text-success mb-1">Activity Completed</p>
            <p className="text-xs text-muted-foreground">
              Discovery Call • Evidence attached • {file?.name || 'No file attached'}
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
            <CardTitle>Discovery Call</CardTitle>
            <CardDescription>Due: Today at 3:00 PM</CardDescription>
          </div>
          <Badge>High Priority</Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="rounded-lg border border-border bg-muted/30 p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-muted-foreground">Evidence Required</p>
            {file && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRemoveFile}
                className="h-6 px-2"
              >
                <X className="w-3 h-3" />
              </Button>
            )}
          </div>

          {file ? (
            <div className="flex items-center gap-2 p-2 rounded bg-background border border-border">
              <FileText className="w-4 h-4 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
          ) : (
            <label className="flex items-center justify-center gap-2 p-3 rounded border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors duration-[250ms] cursor-pointer">
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
              />
              <Upload className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Click to upload document
              </span>
            </label>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleComplete}
          loading={state === 'loading'}
          disabled={state === 'loading'}
          className="w-full"
        >
          {state === 'loading' ? 'Completing...' : 'Mark as Complete'}
        </Button>
      </CardFooter>
    </Card>
  )
}
