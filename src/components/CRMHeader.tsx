import { Search, Plus, HelpCircle, Mail, Bell, User, Presentation, Crown, Building2, UserPlus, Briefcase, Phone, FileText, Calendar, BookOpen, Video, MessageCircle, Keyboard, Puzzle, Settings, Link2, LogOut } from 'lucide-react';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

interface CRMHeaderProps {
  onAddJob?: () => void;
  onAddContact?: () => void;
  onLogCall?: () => void;
  onAddNote?: () => void;
  onScheduleMeeting?: () => void;
}

export function CRMHeader({ onAddJob, onAddContact, onLogCall, onAddNote, onScheduleMeeting }: CRMHeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6">
      {/* Left: Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-tertiary)' }} />
          <Input
            placeholder="Search By Name, Job, Email & LinkedIn URL"
            className="pl-9 h-10"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Book a Demo */}
        <button 
          className="flex items-center gap-2 px-5 py-2.5 rounded-md transition-colors hover:opacity-90"
          style={{ backgroundColor: 'var(--primary)', color: 'white' }}
        >
          <Presentation className="w-4 h-4" />
          <span className="text-[14px] font-[500]">Book a Demo</span>
        </button>

        {/* Quick Actions Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:opacity-90"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <Plus className="w-6 h-6 text-white" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuItem onClick={onAddJob} className="hover:bg-green-50">
              <Building2 className="w-5 h-5 mr-3" />
              Add Company
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onAddContact} className="hover:bg-green-50">
              <UserPlus className="w-5 h-5 mr-3" />
              Add Contact
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onAddJob} className="hover:bg-green-50">
              <Briefcase className="w-5 h-5 mr-3" />
              Add Job
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onLogCall} className="hover:bg-green-50">
              <Phone className="w-5 h-5 mr-3" />
              Log Call
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onAddNote} className="hover:bg-green-50">
              <FileText className="w-5 h-5 mr-3" />
              Add Note
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onScheduleMeeting} className="hover:bg-green-50">
              <Calendar className="w-5 h-5 mr-3" />
              Schedule Meeting
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Upgrade Your Account */}
        <button 
          className="flex items-center gap-2 px-5 py-2.5 rounded-md transition-colors hover:opacity-90"
          style={{ backgroundColor: 'var(--primary)', color: 'white' }}
        >
          <Crown className="w-4 h-4" />
          <span className="text-[14px] font-[500]">Upgrade Your Account</span>
        </button>

        {/* Help Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-gray-200"
              style={{ backgroundColor: 'var(--secondary)' }}
            >
              <HelpCircle className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuItem className="hover:bg-blue-50">
              <BookOpen className="w-5 h-5 mr-3" />
              Help Articles
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-blue-50">
              <Video className="w-5 h-5 mr-3" />
              Help Videos
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-blue-50">
              <MessageCircle className="w-5 h-5 mr-3" />
              Contact Support
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-blue-50">
              <Keyboard className="w-5 h-5 mr-3" />
              Keyboard Shortcuts
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="hover:bg-blue-50">
              <Puzzle className="w-5 h-5 mr-3" />
              <div className="flex items-center justify-between flex-1">
                <span>Install Chrome Extension</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                  New
                </span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Email */}
        <button 
          className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-gray-200"
          style={{ backgroundColor: 'var(--secondary)' }}
        >
          <Mail className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
        </button>

        {/* Notifications */}
        <button 
          className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-gray-200"
          style={{ backgroundColor: 'var(--secondary)' }}
        >
          <Bell className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
        </button>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              style={{ backgroundColor: 'var(--avatar-bg)' }}
            >
              <span className="text-white text-[16px] font-[600]">U</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <div className="px-4 py-3 border-b border-border">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'var(--avatar-bg)' }}
                >
                  <span className="text-white text-[18px] font-[600]">U</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[16px] font-[700] truncate">Utkarsha Vijay Salve</p>
                  <p className="text-[14px] truncate" style={{ color: 'var(--text-secondary)' }}>
                    usalve@gitam.in
                  </p>
                </div>
              </div>
            </div>

            <div className="py-1">
              <DropdownMenuItem className="h-11 px-4">
                <User className="w-5 h-5 mr-3" />
                My Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="h-11 px-4">
                <Settings className="w-5 h-5 mr-3" />
                Account Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="h-11 px-4">
                <Link2 className="w-5 h-5 mr-3" />
                Integrations
              </DropdownMenuItem>
            </div>

            <DropdownMenuSeparator />

            <div className="py-1">
              <DropdownMenuItem 
                className="h-11 px-4 hover:bg-red-50"
                style={{ color: 'var(--destructive)' }}
              >
                <LogOut className="w-5 h-5 mr-3" />
                Sign Out
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
