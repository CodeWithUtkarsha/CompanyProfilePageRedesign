import { User, Settings, Mail, Calendar, Link2, BookOpen, Video, Puzzle, LogOut } from 'lucide-react';

export function HeaderComparison() {
  return (
    <div className="min-h-screen bg-background p-12 pt-[64px]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-[32px] font-[700] mb-2">Frame 7: Profile Dropdown Comparison</h1>
          <p className="text-[16px]" style={{ color: 'var(--text-secondary)' }}>
            Before vs After - Information Architecture Improvements
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12">
          {/* Before */}
          <div>
            <div className="mb-4">
              <h2 className="text-[20px] font-[600] mb-2">Before</h2>
              <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                10 mixed items causing cognitive overload
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-2 w-72">
              <div className="px-3 py-2 border-b border-border">
                <p className="text-[14px] font-[600]">Utkarsha Vijay Salve</p>
                <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>usalve@gitam.in</p>
              </div>

              <div className="py-1">
                <MenuItem icon={User} label="Profile" />
                <MenuItem icon={Mail} label="Email Settings" />
                <MenuItem icon={Calendar} label="Calendar Settings" />
                <MenuItem icon={Calendar} label="Meeting Integration" />
                <MenuItem icon={Calendar} label="Meeting Scheduler" />
                <MenuItem icon={Link2} label="LinkedIn Integration" />
                <MenuItem icon={BookOpen} label="Help Articles" />
                <MenuItem icon={Video} label="Help Videos" />
                <MenuItem icon={Puzzle} label="Chrome Extension" />
                <MenuItem icon={LogOut} label="Sign Out" isDestructive />
              </div>

              {/* Annotations */}
              <div className="mt-4 space-y-2">
                <Annotation color="#E74C3C" label="Mixed categories cause cognitive overload" />
                <Annotation color="#E74C3C" label="Help buried inside settings" />
                <Annotation color="#E74C3C" label="Poor information scent" />
              </div>
            </div>
          </div>

          {/* After */}
          <div>
            <div className="mb-4">
              <h2 className="text-[20px] font-[600] mb-2">After</h2>
              <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                5 focused items with clear hierarchy
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-2 w-72">
              <div className="px-3 py-2 border-b border-border">
                <p className="text-[14px] font-[600]">Utkarsha Vijay Salve</p>
                <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>usalve@gitam.in</p>
              </div>

              <div className="py-1">
                <MenuItem icon={User} label="My Profile" />
                <MenuItem icon={Settings} label="Account Settings" />
                <MenuItem icon={Link2} label="Integrations" />
              </div>

              <div className="border-t border-border py-1">
                <MenuItem icon={LogOut} label="Sign Out" isDestructive />
              </div>

              {/* Annotations */}
              <div className="mt-4 space-y-2">
                <Annotation color="#27AE60" label="50% fewer items" />
                <Annotation color="#27AE60" label="Account-only focus" />
                <Annotation color="#27AE60" label="Improved hierarchy" />
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Table */}
        <div className="mt-12 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-[18px] font-[600] mb-4">Improvement Metrics</h3>
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 text-[14px] font-[600]">Metric</th>
                <th className="text-center py-3 text-[14px] font-[600]">Before</th>
                <th className="text-center py-3 text-[14px] font-[600]">After</th>
                <th className="text-center py-3 text-[14px] font-[600]">Improvement</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-3 text-[14px]">Profile menu items</td>
                <td className="text-center py-3 text-[14px]">10</td>
                <td className="text-center py-3 text-[14px]">5</td>
                <td className="text-center py-3 text-[14px] font-[600]" style={{ color: 'var(--success)' }}>50% reduction</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 text-[14px]">Clicks to Help</td>
                <td className="text-center py-3 text-[14px]">3</td>
                <td className="text-center py-3 text-[14px]">1</td>
                <td className="text-center py-3 text-[14px] font-[600]" style={{ color: 'var(--success)' }}>66% faster</td>
              </tr>
              <tr>
                <td className="py-3 text-[14px]">Settings Organization</td>
                <td className="text-center py-3 text-[14px]">Scattered</td>
                <td className="text-center py-3 text-[14px]">Centralized</td>
                <td className="text-center py-3 text-[14px] font-[600]" style={{ color: 'var(--success)' }}>Logical</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MenuItem({ icon: Icon, label, isDestructive }: { icon: any; label: string; isDestructive?: boolean }) {
  return (
    <div 
      className={`flex items-center gap-3 px-3 py-2 rounded cursor-pointer hover:bg-secondary transition-colors ${
        isDestructive ? 'text-destructive' : ''
      }`}
    >
      <Icon className="w-4 h-4" />
      <span className="text-[14px]">{label}</span>
    </div>
  );
}

function Annotation({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-start gap-2">
      <div 
        className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </p>
    </div>
  );
}
