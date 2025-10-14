import { Search, Plus, Bell, HelpCircle, User, Settings, Link2, LogOut, BookOpen, Video, MessageCircle, Keyboard, Puzzle, Building2, UserPlus, Briefcase, Phone, FileText, Calendar } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface GlobalHeaderRedesignedProps {
  onAddJob?: () => void;
  onAddContact?: () => void;
  onLogCall?: () => void;
  onAddNote?: () => void;
  onScheduleMeeting?: () => void;
}

export function GlobalHeaderRedesigned({ onAddJob, onAddContact, onLogCall, onAddNote, onScheduleMeeting }: GlobalHeaderRedesignedProps) {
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
      <div className="flex items-center gap-3">
        <button className="text-[14px] hover:underline" style={{ color: 'var(--primary)' }}>
          Book a Demo
        </button>
        
        <div 
          className="px-3 py-1.5 rounded-full text-[14px] font-[500]"
          style={{ backgroundColor: 'var(--primary)', color: 'white' }}
        >
          Upgrade
        </div>

        {/* Quick Actions Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="ghost">
              <Plus className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={onAddJob}>
              <Building2 className="w-4 h-4 mr-3" />
              Add Company
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onAddContact}>
              <UserPlus className="w-4 h-4 mr-3" />
              Add Contact
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onAddJob}>
              <Briefcase className="w-4 h-4 mr-3" />
              Add Job
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onLogCall}>
              <Phone className="w-4 h-4 mr-3" />
              Log Call
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onAddNote}>
              <FileText className="w-4 h-4 mr-3" />
              Add Note
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onScheduleMeeting}>
              <Calendar className="w-4 h-4 mr-3" />
              Schedule Meeting
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Help Menu */}
        <TooltipProvider>
          <Tooltip>
            <DropdownMenu>
              <TooltipTrigger asChild>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost">
                    <HelpCircle className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
              </TooltipTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <BookOpen className="w-4 h-4 mr-3" />
                  Help Articles
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Video className="w-4 h-4 mr-3" />
                  Help Videos
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MessageCircle className="w-4 h-4 mr-3" />
                  Contact Support
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Keyboard className="w-4 h-4 mr-3" />
                  Keyboard Shortcuts
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Puzzle className="w-4 h-4 mr-3" />
                  Install Chrome Extension
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <TooltipContent>
              <p>Help & Support</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Notifications */}
        <Button size="icon" variant="ghost">
          <Bell className="w-5 h-5" />
        </Button>

        {/* Profile Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="focus:outline-none focus:ring-2 focus:ring-primary rounded-full">
              <Avatar>
                <AvatarFallback style={{ backgroundColor: 'var(--secondary)' }}>UV</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <div className="px-3 py-2">
              <p className="text-[14px] font-[600]">Utkarsha Vijay Salve</p>
              <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>usalve@gitam.in</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="w-4 h-4 mr-3" />
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="w-4 h-4 mr-3" />
              Account Settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link2 className="w-4 h-4 mr-3" />
              Integrations
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <LogOut className="w-4 h-4 mr-3" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
