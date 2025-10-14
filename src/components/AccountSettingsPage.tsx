import { User, Mail, Calendar, Link2, Shield, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function AccountSettingsPage() {
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'email', label: 'Email & Notifications', icon: Mail },
    { id: 'calendar', label: 'Calendar & Meetings', icon: Calendar, hasSubmenu: true },
    { id: 'integrations', label: 'Integrations', icon: Link2 },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-background pt-[52px]">
      {/* Global Header */}
      <header className="h-[60px] bg-white border-b border-border px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <span className="text-white font-[700]">R</span>
          </div>
          <span className="text-[18px] font-[700]">RecruitCRM</span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-[14px]">
          <span style={{ color: 'var(--text-secondary)' }}>Home</span>
          <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-tertiary)' }} />
          <span style={{ color: 'var(--foreground)' }}>Account Settings</span>
        </div>

        <h1 className="text-[32px] font-[700] mb-8">Account Settings</h1>

        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar Navigation */}
          <div className="col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-2">
              {sections.map((section) => (
                <div key={section.id}>
                  <button
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                      activeSection === section.id
                        ? 'bg-primary/10'
                        : 'hover:bg-secondary'
                    }`}
                  >
                    <section.icon 
                      className="w-5 h-5" 
                      style={{ color: activeSection === section.id ? 'var(--primary)' : 'var(--text-secondary)' }} 
                    />
                    <span 
                      className="text-[14px] flex-1 text-left"
                      style={{ 
                        color: activeSection === section.id ? 'var(--primary)' : 'var(--foreground)',
                        fontWeight: activeSection === section.id ? 600 : 400
                      }}
                    >
                      {section.label}
                    </span>
                  </button>

                  {/* Submenu for Calendar & Meetings */}
                  {section.hasSubmenu && activeSection === 'calendar' && (
                    <div className="ml-8 mt-1 mb-2 space-y-1">
                      <SubMenuItem label="Calendar Settings" />
                      <SubMenuItem label="Meeting Integration" />
                      <SubMenuItem label="Meeting Scheduler" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Annotation */}
            <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
              <p className="text-[12px] font-[600] mb-2" style={{ color: 'var(--primary)' }}>
                ✓ Unified Settings
              </p>
              <p className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                All personal and integration settings now centralized in one location.
              </p>
            </div>
          </div>

          {/* Right Panel Content */}
          <div className="col-span-9">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {activeSection === 'profile' && <ProfileContent />}
              {activeSection === 'email' && <EmailContent />}
              {activeSection === 'calendar' && <CalendarContent />}
              {activeSection === 'integrations' && <IntegrationsContent />}
              {activeSection === 'security' && <SecurityContent />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubMenuItem({ label }: { label: string }) {
  return (
    <button className="w-full text-left px-4 py-2 text-[13px] rounded hover:bg-secondary transition-colors" style={{ color: 'var(--text-secondary)' }}>
      {label}
    </button>
  );
}

function ProfileContent() {
  return (
    <div>
      <h2 className="text-[24px] font-[700] mb-6">Profile Settings</h2>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
            <span className="text-[24px] font-[600]">UV</span>
          </div>
          <div>
            <p className="text-[16px] font-[600] mb-1">Utkarsha Vijay Salve</p>
            <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>usalve@gitam.in</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <SettingField label="First Name" value="Utkarsha" />
          <SettingField label="Last Name" value="Vijay Salve" />
          <SettingField label="Job Title" value="Recruiter" />
          <SettingField label="Phone" value="+1 (555) 123-4567" />
        </div>
      </div>
    </div>
  );
}

function EmailContent() {
  return (
    <div>
      <h2 className="text-[24px] font-[700] mb-6">Email & Notifications</h2>
      <p className="text-[14px] mb-4" style={{ color: 'var(--text-secondary)' }}>
        Manage your email preferences and notification settings.
      </p>
      <div className="space-y-4">
        <SettingToggle label="Email notifications for new candidates" />
        <SettingToggle label="Daily activity summary" />
        <SettingToggle label="Weekly reports" />
      </div>
    </div>
  );
}

function CalendarContent() {
  return (
    <div>
      <h2 className="text-[24px] font-[700] mb-6">Calendar & Meetings</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-[18px] font-[600] mb-3">Calendar Settings</h3>
          <p className="text-[14px] mb-4" style={{ color: 'var(--text-secondary)' }}>
            Configure your calendar preferences and availability.
          </p>
        </div>

        <div>
          <h3 className="text-[18px] font-[600] mb-3">Meeting Integration</h3>
          <p className="text-[14px] mb-4" style={{ color: 'var(--text-secondary)' }}>
            Connect your calendar tools (Google Calendar, Outlook, etc.)
          </p>
        </div>

        <div>
          <h3 className="text-[18px] font-[600] mb-3">Meeting Scheduler</h3>
          <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
            Set up your meeting scheduler preferences.
          </p>
        </div>
      </div>
    </div>
  );
}

function IntegrationsContent() {
  return (
    <div>
      <h2 className="text-[24px] font-[700] mb-6">Integrations</h2>
      <div className="space-y-4">
        <IntegrationCard 
          name="LinkedIn Integration" 
          description="Connect your LinkedIn account to import profiles"
          isConnected={true}
        />
        <IntegrationCard 
          name="Chrome Extension" 
          description="Install browser extension for quick access"
          isConnected={false}
        />
      </div>
    </div>
  );
}

function SecurityContent() {
  return (
    <div>
      <h2 className="text-[24px] font-[700] mb-6">Security</h2>
      <div className="space-y-4">
        <SettingToggle label="Two-factor authentication" />
        <SettingToggle label="Session timeout after 30 minutes" />
        <button 
          className="px-4 py-2 rounded-lg mt-4"
          style={{ backgroundColor: 'var(--primary)', color: 'white' }}
        >
          Change Password
        </button>
      </div>
    </div>
  );
}

function SettingField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="block text-[14px] font-[500] mb-2">{label}</label>
      <input 
        type="text" 
        value={value}
        className="w-full px-3 py-2 border border-border rounded-lg text-[14px]"
        readOnly
      />
    </div>
  );
}

function SettingToggle({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between p-4 border border-border rounded-lg">
      <span className="text-[14px]">{label}</span>
      <div className="w-12 h-6 bg-primary rounded-full relative">
        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
      </div>
    </div>
  );
}

function IntegrationCard({ name, description, isConnected }: { name: string; description: string; isConnected: boolean }) {
  return (
    <div className="p-4 border border-border rounded-lg flex items-start justify-between">
      <div>
        <h4 className="text-[16px] font-[600] mb-1">{name}</h4>
        <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>{description}</p>
      </div>
      <button 
        className={`px-4 py-2 rounded-lg text-[14px] ${
          isConnected ? 'border border-border' : ''
        }`}
        style={isConnected ? {} : { backgroundColor: 'var(--primary)', color: 'white' }}
      >
        {isConnected ? 'Connected' : 'Connect'}
      </button>
    </div>
  );
}
