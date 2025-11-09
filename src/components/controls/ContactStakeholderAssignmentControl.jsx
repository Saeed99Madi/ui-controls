import { useState } from 'react'
import { Check, User, Star } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/utils'

const CONTACTS = [
  { id: '1', name: 'Sarah Johnson', role: 'VP of Sales', email: 'sarah@acme.com', isPrimary: false },
  { id: '2', name: 'Mike Chen', role: 'Technical Lead', email: 'mike@acme.com', isPrimary: false },
  { id: '3', name: 'Emily Rodriguez', role: 'Procurement Manager', email: 'emily@acme.com', isPrimary: false },
  { id: '4', name: 'David Park', role: 'CTO', email: 'david@acme.com', isPrimary: false },
]

export function ContactStakeholderAssignmentControl() {
  const [contacts, setContacts] = useState(CONTACTS)
  const [loading, setLoading] = useState(null)
  const [state, setState] = useState('empty') // empty | success

  const handleSetPrimary = (contactId) => {
    setLoading(contactId)
    setTimeout(() => {
      setContacts(prev => prev.map(contact => ({
        ...contact,
        isPrimary: contact.id === contactId
      })))
      setLoading(null)
      setState('success')
      setTimeout(() => setState('empty'), 2500)
    }, 800)
  }

  const primaryContact = contacts.find(c => c.isPrimary)

  if (state === 'success' && primaryContact) {
    return (
      <Card className="border-success bg-success/5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-10 h-10 rounded-full bg-success flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 pt-1">
            <p className="text-sm font-medium text-success mb-1">Primary Stakeholder Set</p>
            <p className="text-xs text-muted-foreground">
              {primaryContact.name} • {primaryContact.role}
            </p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assign Primary Stakeholder</CardTitle>
        <CardDescription>Select the main decision maker for this opportunity</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-2">
          {contacts.map((contact) => {
            const isLoading = loading === contact.id

            return (
              <div
                key={contact.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg border transition-all duration-[250ms]",
                  contact.isPrimary
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                )}
              >
                {/* Avatar */}
                <div className={cn(
                  "shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-[250ms]",
                  contact.isPrimary
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground"
                )}>
                  {contact.isPrimary ? (
                    <Star className="w-5 h-5 fill-current" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>

                {/* Contact info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">{contact.name}</p>
                    {contact.isPrimary && (
                      <Badge variant="primary" className="text-xs">Primary</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{contact.role}</p>
                  <p className="text-xs text-muted-foreground">{contact.email}</p>
                </div>

                {/* Action button */}
                {!contact.isPrimary && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleSetPrimary(contact.id)}
                    loading={isLoading}
                    disabled={isLoading}
                    className="shrink-0"
                  >
                    {isLoading ? 'Setting...' : 'Set as Primary'}
                  </Button>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
