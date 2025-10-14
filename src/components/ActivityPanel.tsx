import { Phone, Mail, Calendar, FileText, Plus } from 'lucide-react';
import { Button } from './ui/button';

export interface Activity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'note';
  description: string;
  timestamp: string;
}

interface ActivityPanelProps {
  activities: Activity[];
  onLogActivity: () => void;
}

const activityIcons = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  note: FileText,
};

export function ActivityPanel({ activities, onLogActivity }: ActivityPanelProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 sticky top-20">
      <h3 className="text-[18px] font-[600] mb-4">Recent Activities</h3>

      {activities.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-[14px] mb-4" style={{ color: 'var(--text-secondary)' }}>
            No activities yet. Log a call or note to get started.
          </p>
          <Button onClick={onLogActivity} variant="outline" size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            Log New Activity
          </Button>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-4">
            {activities.map((activity) => {
              const Icon = activityIcons[activity.type];
              return (
                <div key={activity.id} className="flex gap-3 pb-3 border-b border-border last:border-0">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'var(--secondary)' }}
                  >
                    <Icon className="w-4 h-4" style={{ color: 'var(--primary)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] mb-1">{activity.description}</p>
                    <p className="text-[12px]" style={{ color: 'var(--text-tertiary)' }}>
                      {activity.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Button onClick={onLogActivity} variant="outline" className="w-full gap-2">
            <Plus className="w-4 h-4" />
            Log New Activity
          </Button>
        </>
      )}
    </div>
  );
}
