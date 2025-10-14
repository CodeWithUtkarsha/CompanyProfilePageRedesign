import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { CRMHeader } from './components/CRMHeader';
import { CompanyHeader } from './components/CompanyHeader';
import { QuickActions } from './components/QuickActions';
import { TabsNavigation } from './components/TabsNavigation';
import { JobCard, Job } from './components/JobCard';
import { ActivityPanel, Activity } from './components/ActivityPanel';
import { AddJobModal } from './components/AddJobModal';
import { AddContactModal } from './components/AddContactModal';
import { LogActivityModal } from './components/LogActivityModal';
import { PipelineModal } from './components/PipelineModal';
import { Toast } from './components/Toast';

export default function App() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [activeNavItem, setActiveNavItem] = useState('companies');
  const [activeTab, setActiveTab] = useState('Jobs');
  const [isAddJobModalOpen, setIsAddJobModalOpen] = useState(false);
  const [isAddContactModalOpen, setIsAddContactModalOpen] = useState(false);
  const [isLogActivityModalOpen, setIsLogActivityModalOpen] = useState(false);
  const [isPipelineModalOpen, setIsPipelineModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' as 'success' | 'error' });

  // Company data
  const company = {
    name: 'Dunder Mifflin Paper Co.',
    website: 'dunder.example.com',
    location: 'Scranton, PA',
    industry: 'Paper & Stationery',
    owner: 'Michael Scott',
    lastUpdated: '2 hours ago',
    status: 'Active' as const,
  };

  const [stats, setStats] = useState({
    jobs: 6,
    candidates: 24,
    activities: 47,
  });

  // Jobs data
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: 'Regional Sales Manager',
      location: 'Scranton, PA',
      jobType: 'Full-time',
      contact: 'Michael Scott',
      owner: 'Michael Scott',
      status: 'Open',
      candidatesCount: 12,
      placedCount: 0,
    },
    {
      id: '2',
      title: 'Assistant Regional Manager',
      location: 'Scranton, PA',
      jobType: 'Full-time',
      contact: 'Dwight Schrute',
      owner: 'Dwight Schrute',
      status: 'Open',
      candidatesCount: 8,
      placedCount: 1,
    },
    {
      id: '3',
      title: 'Receptionist',
      location: 'Scranton, PA',
      jobType: 'Full-time',
      contact: 'Pam Beesly',
      owner: 'Michael Scott',
      status: 'Closed',
      candidatesCount: 15,
      placedCount: 1,
    },
    {
      id: '4',
      title: 'Sales Representative',
      location: 'Scranton, PA',
      jobType: 'Full-time',
      contact: 'Michael Scott',
      owner: 'Dwight Schrute',
      status: 'Open',
      candidatesCount: 20,
      placedCount: 2,
    },
    {
      id: '5',
      title: 'Accountant',
      location: 'Scranton, PA',
      jobType: 'Full-time',
      contact: 'Dwight Schrute',
      owner: 'Michael Scott',
      status: 'Open',
      candidatesCount: 6,
      placedCount: 0,
    },
    {
      id: '6',
      title: 'HR Representative',
      location: 'Scranton, PA',
      jobType: 'Part-time',
      contact: 'Pam Beesly',
      owner: 'Pam Beesly',
      status: 'Closed',
      candidatesCount: 10,
      placedCount: 1,
    },
  ]);

  // Activities data
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      type: 'call',
      description: 'Call logged — Discussed candidate placement',
      timestamp: '1 hour ago',
    },
    {
      id: '2',
      type: 'email',
      description: 'Email sent — Follow-up with hiring manager',
      timestamp: '3 hours ago',
    },
    {
      id: '3',
      type: 'meeting',
      description: 'Meeting scheduled — Interview with candidate',
      timestamp: 'Yesterday',
    },
    {
      id: '4',
      type: 'note',
      description: 'Note added — Candidate showed strong communication skills',
      timestamp: '2 days ago',
    },
  ]);

  const handleAddJob = (job: Job) => {
    setJobs([job, ...jobs]);
    setStats({ ...stats, jobs: stats.jobs + 1 });
    setIsAddJobModalOpen(false);
    showToast('Job created successfully', 'success');
  };

  const handleAddContact = (contact: any) => {
    setIsAddContactModalOpen(false);
    showToast('Contact added successfully', 'success');
  };

  const handleLogActivity = (activity: Activity) => {
    setActivities([activity, ...activities]);
    setStats({ ...stats, activities: stats.activities + 1 });
    setIsLogActivityModalOpen(false);
    showToast('Activity logged successfully', 'success');
  };

  const handleViewPipeline = (job: Job) => {
    setSelectedJob(job);
    setIsPipelineModalOpen(true);
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ isVisible: true, message, type });
  };

  const handleViewHistory = () => {
    showToast('History view coming soon', 'success');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        isExpanded={isSidebarExpanded}
        onToggle={() => setIsSidebarExpanded(!isSidebarExpanded)}
        activeItem={activeNavItem}
        onNavigate={setActiveNavItem}
      />

      {/* Main Content Area */}
      <div 
        className="transition-all duration-300 ease-in-out"
        style={{ marginLeft: isSidebarExpanded ? '220px' : '60px' }}
      >
        {/* Header */}
        <CRMHeader
          onAddJob={() => setIsAddJobModalOpen(true)}
          onAddContact={() => setIsAddContactModalOpen(true)}
          onLogCall={() => setIsLogActivityModalOpen(true)}
          onAddNote={() => setIsLogActivityModalOpen(true)}
          onScheduleMeeting={() => showToast('Schedule meeting coming soon', 'success')}
        />

        {/* Page Content */}
        <div className="p-6">
          <div className="max-w-[1400px] mx-auto">
            <CompanyHeader company={company} stats={stats} />

            <QuickActions
              onAddJob={() => setIsAddJobModalOpen(true)}
              onAddContact={() => setIsAddContactModalOpen(true)}
              onLogActivity={() => setIsLogActivityModalOpen(true)}
              onViewHistory={handleViewHistory}
            />

            <TabsNavigation activeTab={activeTab} onTabChange={setActiveTab} />

            <div className="grid grid-cols-12 gap-6">
              {/* Left Column - Main Content */}
              <div className="col-span-8 space-y-4">
                {activeTab === 'Jobs' && (
                  <>
                    {jobs.map((job) => (
                      <JobCard key={job.id} job={job} onViewPipeline={handleViewPipeline} />
                    ))}
                  </>
                )}

                {activeTab === 'Contacts' && (
                  <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <p className="text-[16px] mb-4" style={{ color: 'var(--text-secondary)' }}>
                      Contacts view coming soon
                    </p>
                  </div>
                )}

                {activeTab === 'Candidates' && (
                  <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <p className="text-[16px] mb-4" style={{ color: 'var(--text-secondary)' }}>
                      Candidates view coming soon
                    </p>
                  </div>
                )}

                {activeTab === 'Activities' && (
                  <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <p className="text-[16px] mb-4" style={{ color: 'var(--text-secondary)' }}>
                      Activities view coming soon
                    </p>
                  </div>
                )}

                {activeTab === 'Notes' && (
                  <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <p className="text-[16px] mb-4" style={{ color: 'var(--text-secondary)' }}>
                      Notes view coming soon
                    </p>
                  </div>
                )}

                {activeTab === 'Tasks' && (
                  <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <p className="text-[16px] mb-4" style={{ color: 'var(--text-secondary)' }}>
                      Tasks view coming soon
                    </p>
                  </div>
                )}

                {activeTab === 'Deals' && (
                  <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                    <p className="text-[16px] mb-4" style={{ color: 'var(--text-secondary)' }}>
                      Deals view coming soon
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column - Activity Panel */}
              <div className="col-span-4">
                <ActivityPanel activities={activities} onLogActivity={() => setIsLogActivityModalOpen(true)} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddJobModal
        isOpen={isAddJobModalOpen}
        onClose={() => setIsAddJobModalOpen(false)}
        onSave={handleAddJob}
      />

      <AddContactModal
        isOpen={isAddContactModalOpen}
        onClose={() => setIsAddContactModalOpen(false)}
        onSave={handleAddContact}
        companyName={company.name}
      />

      <LogActivityModal
        isOpen={isLogActivityModalOpen}
        onClose={() => setIsLogActivityModalOpen(false)}
        onSave={handleLogActivity}
      />

      <PipelineModal
        isOpen={isPipelineModalOpen}
        onClose={() => setIsPipelineModalOpen(false)}
        job={selectedJob}
      />

      {/* Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  );
}
