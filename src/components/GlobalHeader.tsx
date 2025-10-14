import { Search, Plus } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';

export function GlobalHeader() {
  return (
    <header className="h-[60px] bg-white border-b border-border px-6 flex items-center justify-between">
      {/* Left: Logo and Search */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <span className="text-white font-[700]">R</span>
          </div>
          <span className="text-[18px] font-[700]">RecruitCRM</span>
        </div>

        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-tertiary)' }} />
          <Input
            placeholder="Search..."
            className="pl-9"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        <button className="text-[14px] hover:underline" style={{ color: 'var(--primary)' }}>
          Book a Demo
        </button>
        
        <div 
          className="px-3 py-1.5 rounded-full text-[14px] font-[500]"
          style={{ backgroundColor: 'var(--primary)', color: 'white' }}
        >
          Upgrade
        </div>

        <Button size="icon" variant="ghost">
          <Plus className="w-5 h-5" />
        </Button>

        <Avatar>
          <AvatarFallback style={{ backgroundColor: 'var(--secondary)' }}>MS</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
