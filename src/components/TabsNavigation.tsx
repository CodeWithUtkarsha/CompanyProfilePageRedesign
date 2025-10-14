import { Search, Filter } from 'lucide-react';
import { Input } from './ui/input';

const tabs = ['Jobs', 'Contacts', 'Candidates', 'Activities', 'Notes', 'Tasks', 'Deals'];

interface TabsNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function TabsNavigation({ activeTab, onTabChange }: TabsNavigationProps) {
  return (
    <div className="sticky top-0 z-10 bg-white border-b border-border mb-6">
      <div className="flex items-center justify-between h-14 px-6">
        <div className="flex items-center gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`relative h-14 px-1 transition-colors ${
                activeTab === tab
                  ? 'font-[600]'
                  : 'font-[400]'
              }`}
              style={{
                color: activeTab === tab ? 'var(--primary)' : 'var(--text-secondary)',
              }}
            >
              {tab}
              {activeTab === tab && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ backgroundColor: 'var(--primary)' }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-tertiary)' }} />
            <Input
              placeholder="Search..."
              className="pl-9 w-64 h-9"
            />
          </div>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Filter className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
          </button>
        </div>
      </div>
    </div>
  );
}
