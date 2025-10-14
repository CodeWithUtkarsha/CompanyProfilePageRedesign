import { useState } from 'react';
import { LayoutGrid, Users, Building2, Briefcase, BarChart3, Mail, Calendar, DollarSign, Clock, Folder, Settings, User, Menu, ChevronLeft } from 'lucide-react';

interface SidebarProps {
  isExpanded: boolean;
  onToggle: () => void;
  activeItem: string;
  onNavigate: (item: string) => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'contacts', label: 'Contacts', icon: Users },
  { id: 'companies', label: 'Companies', icon: Building2 },
  { id: 'jobs', label: 'Jobs', icon: Briefcase },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'deals', label: 'Deals', icon: DollarSign },
  { id: 'activities', label: 'Activities', icon: Clock },
  { id: 'files', label: 'Files', icon: Folder },
];

const footerItems = [
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'profile', label: 'Profile', icon: User },
];

export function Sidebar({ isExpanded, onToggle, activeItem, onNavigate }: SidebarProps) {
  return (
    <aside 
      className="fixed left-0 top-0 h-screen transition-all duration-300 ease-in-out z-40"
      style={{ 
        width: isExpanded ? '220px' : '60px',
        backgroundColor: 'var(--sidebar-bg)'
      }}
    >
      {/* Header */}
      <div className="h-16 relative">
        {isExpanded ? (
          <div className="h-full flex items-center justify-between px-3">
            <div className="flex items-center gap-2">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                <span className="text-white text-[18px] font-[700]">R</span>
              </div>
              <span className="text-white text-[16px] font-[600]">RecruitCRM</span>
            </div>
            <button
              onClick={onToggle}
              className="p-1 rounded hover:bg-sidebar-hover transition-colors flex-shrink-0 ml-2"
            >
              <ChevronLeft className="w-5 h-5" style={{ color: 'var(--sidebar-text)' }} />
            </button>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center py-2">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-1"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <span className="text-white text-[18px] font-[700]">R</span>
            </div>
            <button
              onClick={onToggle}
              className="p-0.5 rounded hover:bg-sidebar-hover transition-colors"
            >
              <Menu className="w-4 h-4" style={{ color: 'var(--sidebar-text)' }} />
            </button>
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-2 py-4">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 rounded transition-all duration-200 ${
                  isExpanded ? 'px-4 py-3' : 'px-3 py-3 justify-center'
                }`}
                style={{
                  backgroundColor: isActive ? 'var(--sidebar-active)' : 'transparent',
                  borderLeft: isActive && isExpanded ? '4px solid var(--sidebar-active-border)' : '4px solid transparent',
                  color: isActive ? '#FFFFFF' : 'var(--sidebar-text)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'var(--sidebar-hover)';
                    e.currentTarget.style.color = '#FFFFFF';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--sidebar-text)';
                  }
                }}
              >
                <Icon 
                  className="w-6 h-6 flex-shrink-0" 
                  style={{ color: isActive ? 'var(--sidebar-active-border)' : 'currentColor' }}
                />
                {isExpanded && (
                  <>
                    <span className={`text-[14px] flex-1 text-left ${isActive ? 'font-[700]' : 'font-[400]'}`}>
                      {item.label}
                    </span>
                    {isActive && (
                      <ChevronLeft 
                        className="w-4 h-4 rotate-180" 
                        style={{ color: 'var(--sidebar-active-border)' }}
                      />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-2 pb-4">
        <div 
          className="h-px mb-2"
          style={{ backgroundColor: 'var(--sidebar-divider)' }}
        />
        <div className="space-y-1">
          {footerItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 rounded transition-all duration-200 ${
                  isExpanded ? 'px-4 py-3' : 'px-3 py-3 justify-center'
                }`}
                style={{
                  backgroundColor: isActive ? 'var(--sidebar-active)' : 'transparent',
                  color: isActive ? '#FFFFFF' : 'var(--sidebar-text)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'var(--sidebar-hover)';
                    e.currentTarget.style.color = '#FFFFFF';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--sidebar-text)';
                  }
                }}
              >
                <Icon className="w-6 h-6 flex-shrink-0" />
                {isExpanded && (
                  <span className="text-[14px] flex-1 text-left">{item.label}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
