import { GlobalHeaderRedesigned } from './GlobalHeaderRedesigned';

export function HeaderRedesignFrame() {
  return (
    <div className="min-h-screen bg-background pt-[52px]">
      <div className="mb-8 p-8 bg-white">
        <h1 className="text-[32px] font-[700] mb-2">Frame 6: Header Navigation (After Redesign)</h1>
        <p className="text-[16px]" style={{ color: 'var(--text-secondary)' }}>
          Redesigned header with improved information architecture and streamlined actions
        </p>
      </div>

      {/* Redesigned Header */}
      <GlobalHeaderRedesigned />

      {/* Annotations */}
      <div className="max-w-7xl mx-auto p-8 mt-8">
        <div className="grid grid-cols-3 gap-6">
          <AnnotationCard
            title="Profile Menu Simplified"
            description="Only 5 items (50% reduction)"
            metric="50%"
            metricLabel="Fewer Items"
            color="var(--success)"
          />
          <AnnotationCard
            title="Help Icon Added"
            description="66% faster help access"
            metric="66%"
            metricLabel="Faster Access"
            color="var(--primary)"
          />
          <AnnotationCard
            title="Quick Actions Reorganized"
            description="6 focused actions for efficiency"
            metric="6"
            metricLabel="Key Actions"
            color="var(--primary)"
          />
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-[20px] font-[600] mb-4">Key Improvements</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-[16px] font-[600] mb-3" style={{ color: 'var(--primary)' }}>
                Profile Menu
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Reduced from 10 to 5 items
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Account-focused only (removed help items)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Clear visual hierarchy with separators
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[16px] font-[600] mb-3" style={{ color: 'var(--primary)' }}>
                Help Menu
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Dedicated "?" icon for instant recognition
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    1-click access (down from 3 clicks)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Tooltip "Help & Support" for clarity
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[16px] font-[600] mb-3" style={{ color: 'var(--primary)' }}>
                Quick Actions
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    6 common actions in one menu
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Icons for faster visual scanning
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Consistent 16px icon + label spacing
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[16px] font-[600] mb-3" style={{ color: 'var(--primary)' }}>
                Overall Header Layout
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    White background with subtle border #E6E8EC
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Left: Logo + Search | Right: Actions + Profile
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--success)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Consistent 60px height
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnnotationCard({ 
  title, 
  description, 
  metric, 
  metricLabel,
  color 
}: { 
  title: string; 
  description: string; 
  metric: string;
  metricLabel: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-start gap-4 mb-4">
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: color, opacity: 0.1 }}
        >
          <div 
            className="text-[20px] font-[700]"
            style={{ color }}
          >
            {metric}
          </div>
        </div>
        <div className="flex-1">
          <h4 className="text-[16px] font-[600] mb-1">{title}</h4>
          <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>{metricLabel}</p>
        </div>
      </div>
      <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
        {description}
      </p>
    </div>
  );
}
