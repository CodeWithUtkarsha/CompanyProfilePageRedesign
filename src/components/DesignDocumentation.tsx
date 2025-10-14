export function DesignDocumentation() {
  return (
    <div className="min-h-screen bg-background p-12 pt-[64px]">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-[40px] font-[700] mb-4">Recruit CRM Header Redesign</h1>
        <p className="text-[18px] mb-8" style={{ color: 'var(--text-secondary)' }}>
          Documentation for Frame 6-9: Information Architecture Improvements
        </p>

        {/* Overview */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-[28px] font-[700] mb-4">Executive Summary</h2>
          <p className="text-[16px] mb-6" style={{ color: 'var(--text-secondary)' }}>
            The header redesign focuses on three key areas: streamlined profile menu, dedicated help access, 
            and reorganized quick actions. These changes reduce cognitive load and improve task efficiency.
          </p>

          <div className="grid grid-cols-3 gap-6">
            <MetricCard
              value="50%"
              label="Reduction in Profile Menu Items"
              description="From 10 to 5 items"
              color="var(--success)"
            />
            <MetricCard
              value="66%"
              label="Faster Help Access"
              description="From 3 clicks to 1"
              color="var(--primary)"
            />
            <MetricCard
              value="100%"
              label="Settings Centralization"
              description="All in one dedicated page"
              color="var(--primary)"
            />
          </div>
        </div>

        {/* Frame 6 Details */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-[24px] font-[700] mb-4">Frame 6: Header Navigation (After Redesign)</h2>
          <p className="text-[16px] mb-6" style={{ color: 'var(--text-secondary)' }}>
            Complete redesigned header with improved information architecture
          </p>

          <div className="space-y-6">
            <Section
              title="Profile Menu Improvements"
              items={[
                'Reduced from 10 items to 5 focused items',
                'Removed help-related items (moved to dedicated menu)',
                'Clear separation with dividers',
                'User info displayed at top (name + email)',
                'Clean sign-out action at bottom',
              ]}
            />

            <Section
              title="Help Menu (New)"
              items={[
                'Dedicated "?" circle icon for instant recognition',
                'Tooltip shows "Help & Support" on hover',
                '5 organized items: Articles, Videos, Support, Shortcuts, Extension',
                'Logical grouping with separator before Chrome Extension',
                '1-click access instead of 3',
              ]}
            />

            <Section
              title="Quick Actions Dropdown"
              items={[
                '6 common actions: Add Company, Contact, Job, Log Call, Add Note, Schedule Meeting',
                'Each item has icon for faster scanning',
                'Consistent 16px spacing between icon and label',
                'Alphabetically and logically organized',
                'Maintains existing "+" icon for familiarity',
              ]}
            />

            <Section
              title="Visual Design"
              items={[
                'White background with subtle border (#E6E8EC)',
                'Consistent 60px height',
                '8px border radius for all dropdowns',
                'Soft shadows for depth (y:2px, blur:8px, opacity:10%)',
                'Recruit CRM blue (#2E73E8) for primary actions',
              ]}
            />
          </div>
        </div>

        {/* Frame 7 Details */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-[24px] font-[700] mb-4">Frame 7: Profile Dropdown Comparison</h2>
          <p className="text-[16px] mb-6" style={{ color: 'var(--text-secondary)' }}>
            Before vs After comparison showing the dramatic improvement in information architecture
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-[18px] font-[600] mb-3">Before (Problems)</h3>
              <ul className="space-y-2">
                <ProblemItem text="10 mixed items causing decision fatigue" />
                <ProblemItem text="Help resources buried with settings" />
                <ProblemItem text="Poor information scent - unclear categorization" />
                <ProblemItem text="Integration settings mixed with profile" />
                <ProblemItem text="Calendar, email, meeting items all separate" />
              </ul>
            </div>

            <div>
              <h3 className="text-[18px] font-[600] mb-3">After (Solutions)</h3>
              <ul className="space-y-2">
                <SolutionItem text="5 account-focused items only" />
                <SolutionItem text="Help moved to dedicated menu" />
                <SolutionItem text="Clear hierarchy and grouping" />
                <SolutionItem text="Integrations consolidated under one item" />
                <SolutionItem text="Settings organized in dedicated page" />
              </ul>
            </div>
          </div>
        </div>

        {/* Frame 8 Details */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-[24px] font-[700] mb-4">Frame 8: Help Menu Preview</h2>
          <p className="text-[16px] mb-6" style={{ color: 'var(--text-secondary)' }}>
            Detailed view of the new help menu with micro-interactions
          </p>

          <Section
            title="Key Benefits"
            items={[
              '66% faster access - 1 click instead of 3',
              'Reduced cognitive load - separate from account settings',
              'Improved discoverability with universal "?" icon',
              'Better task completion rates for help-seeking users',
              'Hover states provide clear affordance',
            ]}
          />
        </div>

        {/* Frame 9 Details */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-[24px] font-[700] mb-4">Frame 9: Unified Account Settings Page</h2>
          <p className="text-[16px] mb-6" style={{ color: 'var(--text-secondary)' }}>
            Dedicated settings page with all account and integration options
          </p>

          <Section
            title="Page Structure"
            items={[
              'Left sidebar navigation for easy browsing',
              'Breadcrumb navigation (Home > Account Settings)',
              '5 main sections: Profile, Email & Notifications, Calendar & Meetings, Integrations, Security',
              'Calendar section has expandable submenu',
              'Right panel shows selected section content',
              'Consistent spacing and visual hierarchy',
            ]}
          />

          <Section
            title="Content Organization"
            items={[
              'Profile: Basic user info and avatar',
              'Email & Notifications: Communication preferences',
              'Calendar & Meetings: All calendar-related settings unified',
              'Integrations: LinkedIn, Chrome Extension, etc.',
              'Security: Two-factor auth, password, session timeout',
            ]}
          />
        </div>

        {/* Metrics Table */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-[24px] font-[700] mb-6">Improvement Metrics Summary</h2>
          
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-4 text-[16px] font-[600]">Metric</th>
                <th className="text-center py-4 text-[16px] font-[600]">Before</th>
                <th className="text-center py-4 text-[16px] font-[600]">After</th>
                <th className="text-center py-4 text-[16px] font-[600]">Improvement</th>
              </tr>
            </thead>
            <tbody>
              <TableRow
                metric="Profile menu items"
                before="10"
                after="5"
                improvement="50% reduction"
              />
              <TableRow
                metric="Clicks to Help"
                before="3"
                after="1"
                improvement="66% faster"
              />
              <TableRow
                metric="Settings Organization"
                before="Scattered"
                after="Centralized"
                improvement="Logical"
              />
              <TableRow
                metric="Quick Actions"
                before="2-3"
                after="6"
                improvement="2x coverage"
              />
              <TableRow
                metric="Help Resource Discovery"
                before="Hidden"
                after="Visible Icon"
                improvement="Immediate"
              />
            </tbody>
          </table>
        </div>

        {/* Implementation Notes */}
        <div className="bg-white rounded-lg shadow-sm p-8 mt-8">
          <h2 className="text-[24px] font-[700] mb-4">Implementation Notes</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-[18px] font-[600] mb-2">Component Structure</h3>
              <ul className="space-y-2 ml-4">
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • <code>GlobalHeaderRedesigned.tsx</code> - Main header component with all dropdowns
                </li>
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • <code>HeaderComparison.tsx</code> - Before/after comparison frame
                </li>
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • <code>HelpMenuPreview.tsx</code> - Help menu detail frame
                </li>
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • <code>AccountSettingsPage.tsx</code> - Unified settings page
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[18px] font-[600] mb-2">Design Tokens</h3>
              <ul className="space-y-2 ml-4">
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • Primary: #2E73E8 (Recruit CRM Blue)
                </li>
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • Success: #27AE60 (Green)
                </li>
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • Border: #E0E0E0 / #E6E8EC
                </li>
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • Text Secondary: #6B6B6B
                </li>
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • Border Radius: 8px
                </li>
                <li className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                  • Spacing Unit: 8px base (multiples of 8)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ value, label, description, color }: { value: string; label: string; description: string; color: string }) {
  return (
    <div className="text-center p-6 border border-border rounded-lg">
      <div className="text-[48px] font-[700] mb-2" style={{ color }}>{value}</div>
      <div className="text-[16px] font-[600] mb-1">{label}</div>
      <div className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>{description}</div>
    </div>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-[18px] font-[600] mb-3" style={{ color: 'var(--primary)' }}>{title}</h3>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--primary)' }} />
            <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProblemItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2">
      <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--destructive)' }} />
      <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>{text}</span>
    </li>
  );
}

function SolutionItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2">
      <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
      <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>{text}</span>
    </li>
  );
}

function TableRow({ metric, before, after, improvement }: { metric: string; before: string; after: string; improvement: string }) {
  return (
    <tr className="border-b border-border">
      <td className="py-4 text-[14px]">{metric}</td>
      <td className="text-center py-4 text-[14px]">{before}</td>
      <td className="text-center py-4 text-[14px]">{after}</td>
      <td className="text-center py-4 text-[14px] font-[600]" style={{ color: 'var(--success)' }}>{improvement}</td>
    </tr>
  );
}
