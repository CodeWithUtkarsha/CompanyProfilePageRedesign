import { Plus, UserPlus, Phone, History } from 'lucide-react';
import { Button } from './ui/button';

interface QuickActionsProps {
  onAddJob: () => void;
  onAddContact: () => void;
  onLogActivity: () => void;
  onViewHistory: () => void;
}

export function QuickActions({ onAddJob, onAddContact, onLogActivity, onViewHistory }: QuickActionsProps) {
  return (
    <div className="flex items-center gap-4 mb-6 h-14">
      <Button onClick={onAddJob} className="gap-2">
        <Plus className="w-4 h-4" />
        Add Job
      </Button>
      <Button onClick={onAddContact} variant="outline" className="gap-2">
        <UserPlus className="w-4 h-4" />
        Add Contact
      </Button>
      <Button onClick={onLogActivity} variant="outline" className="gap-2">
        <Phone className="w-4 h-4" />
        Log Activity
      </Button>
      <Button onClick={onViewHistory} variant="outline" className="gap-2">
        <History className="w-4 h-4" />
        View History
      </Button>
    </div>
  );
}
