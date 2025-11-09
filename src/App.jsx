// Form Controls
import { LeadIntakeFormControl } from './components/controls/LeadIntakeFormControl'
import { ProductCatalogEditorControl } from './components/controls/ProductCatalogEditorControl'
import { WaiverApprovalCardControl } from './components/controls/WaiverApprovalCardControl'

// Widget Controls
import { OpportunityStageTrackerControl } from './components/controls/OpportunityStageTrackerControl'
import { EmailIngestAnimationControl } from './components/controls/EmailIngestAnimationControl'
import { OpportunityStageHistoryTimelineControl } from './components/controls/OpportunityStageHistoryTimelineControl'

// Card Controls
import { ActivityCompletionCardControl } from './components/controls/ActivityCompletionCardControl'
import { ChecklistItemCompletionCardControl } from './components/controls/ChecklistItemCompletionCardControl'
import { AgentRecommendationPanelControl } from './components/controls/AgentRecommendationPanelControl'

// List/Menu Controls
import { ProductSelectorControl } from './components/controls/ProductSelectorControl'
import { ContactStakeholderAssignmentControl } from './components/controls/ContactStakeholderAssignmentControl'
import { QuickActionsMenuControl } from './components/controls/QuickActionsMenuControl'

// Panel Controls
import { LeadConversionPanelControl } from './components/controls/LeadConversionPanelControl'
import { ChecklistValidationPanelControl } from './components/controls/ChecklistValidationPanelControl'
import { LegalArtifactViewerControl } from './components/controls/LegalArtifactViewerControl'
import { LeadQualificationChecklistControl } from './components/controls/LeadQualificationChecklistControl'

// Notification Controls
import { SlaBreachBannerControl } from './components/controls/SlaBreachBannerControl'
import { AutoAdvanceStageNotificationControl } from './components/controls/AutoAdvanceStageNotificationControl'

function App() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            CRM Chat Controls
          </h1>
          <p className="text-muted-foreground mb-4">
            18 minimalistic, chat-embedded components with shadcn design system
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">8px grid</span>
            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">44px touch targets</span>
            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">250ms transitions</span>
            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Glass surfaces</span>
          </div>
        </div>

        {/* Notifications Section */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
            Notifications (2)
          </h2>
          <div className="grid gap-4">
            <SlaBreachBannerControl />
            <AutoAdvanceStageNotificationControl />
          </div>
        </section>

        {/* Form Components Section */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
            Form Controls (3)
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <LeadIntakeFormControl />
            <ProductCatalogEditorControl />
            <WaiverApprovalCardControl />
          </div>
        </section>

        {/* Widget Components Section */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
            Widget Controls (3)
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <OpportunityStageTrackerControl />
            <EmailIngestAnimationControl />
            <OpportunityStageHistoryTimelineControl />
          </div>
        </section>

        {/* Card Components Section */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
            Card Controls (3)
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <ActivityCompletionCardControl />
            <ChecklistItemCompletionCardControl />
            <AgentRecommendationPanelControl />
          </div>
        </section>

        {/* List/Menu Components Section */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
            List/Menu Controls (3)
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <ProductSelectorControl />
            <ContactStakeholderAssignmentControl />
            <QuickActionsMenuControl />
          </div>
        </section>

        {/* Panel Components Section */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
            Panel Controls (4)
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <LeadConversionPanelControl />
            <LeadQualificationChecklistControl />
            <ChecklistValidationPanelControl />
            <LegalArtifactViewerControl />
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground mb-2">
            Built with Vite + React + Tailwind CSS • shadcn/ui minimalistic design
          </p>
          <p className="text-xs text-muted-foreground">
            18 production-ready CRM chat-embedded components
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
