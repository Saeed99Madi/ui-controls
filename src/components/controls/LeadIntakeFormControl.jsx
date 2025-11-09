import { useState } from 'react'
import { Check } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Button } from '../ui/Button'
import { Skeleton } from '../ui/Skeleton'

export function LeadIntakeFormControl() {
  const [state, setState] = useState('empty') // loading | empty | success | error
  const [formData, setFormData] = useState({
    company: '',
    contact: '',
    email: '',
    productInterest: '',
  })
  const [errors, setErrors] = useState({})

  const handleSubmit = async (e) => {
    e.preventDefault()
    setState('loading')
    setErrors({})

    // Validation
    const newErrors = {}
    if (!formData.contact.trim()) newErrors.contact = 'Contact name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setState('error')
      return
    }

    // Simulate API call
    setTimeout(() => {
      setState('success')
      setTimeout(() => {
        setState('empty')
        setFormData({ company: '', contact: '', email: '', productInterest: '' })
        setErrors({})
      }, 2500)
    }, 1200)
  }

  // Loading state
  if (state === 'loading') {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Create Lead</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Skeleton className="h-[68px] w-full" />
            <Skeleton className="h-[68px] w-full" />
            <Skeleton className="h-[68px] w-full" />
            <Skeleton className="h-[68px] w-full" />
          </div>
        </CardContent>
        <CardFooter>
          <Skeleton className="h-11 w-full" />
        </CardFooter>
      </Card>
    )
  }

  // Success state
  if (state === 'success') {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Lead created successfully!</p>
            <p className="text-xs text-muted-foreground">
              The new lead has been added to your pipeline and assigned for follow-up.
            </p>
          </div>
        </div>
      </Card>
    )
  }

  // Form state (empty or error)
  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>Create Lead</CardTitle>
        </CardHeader>

        <CardContent>
          <Input
            label="Company"
            type="text"
            placeholder="Acme Corp"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          />

          <Input
            label="Contact Name *"
            type="text"
            placeholder="John Doe"
            value={formData.contact}
            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            error={errors.contact}
          />

          <Input
            label="Email *"
            type="email"
            placeholder="john@acme.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
          />

          <Select
            label="Product Interest"
            value={formData.productInterest}
            onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
          >
            <option value="">Select a product...</option>
            <option value="crm-pro">CRM Professional</option>
            <option value="crm-enterprise">CRM Enterprise</option>
            <option value="sfa-suite">SFA Suite</option>
            <option value="sales-automation">Sales Automation</option>
          </Select>
        </CardContent>

        <CardFooter>
          <Button type="submit" className="w-full">
            Create Lead
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
