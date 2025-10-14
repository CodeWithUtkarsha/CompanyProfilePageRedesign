import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { useState } from 'react';

interface LogActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (activity: any) => void;
}

export function LogActivityModal({ isOpen, onClose, onSave }: LogActivityModalProps) {
  const [formData, setFormData] = useState({
    type: 'call',
    dateTime: new Date().toISOString().slice(0, 16),
    relatedJob: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const typeLabels = {
      call: 'Call logged',
      email: 'Email sent',
      meeting: 'Meeting scheduled',
      note: 'Note added',
    };

    onSave({
      id: Date.now().toString(),
      type: formData.type,
      description: `${typeLabels[formData.type as keyof typeof typeLabels]} — ${formData.notes.substring(0, 50)}${formData.notes.length > 50 ? '...' : ''}`,
      timestamp: 'Just now',
    });
    
    setFormData({
      type: 'call',
      dateTime: new Date().toISOString().slice(0, 16),
      relatedJob: '',
      notes: '',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Log Activity</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="type">Type *</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="call">Call</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="meeting">Meeting</SelectItem>
                <SelectItem value="note">Note</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="dateTime">Date & Time</Label>
            <Input
              id="dateTime"
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="relatedJob">Related Job (Optional)</Label>
            <Input
              id="relatedJob"
              value={formData.relatedJob}
              onChange={(e) => setFormData({ ...formData, relatedJob: e.target.value })}
              placeholder="Search for a job..."
            />
          </div>

          <div>
            <Label htmlFor="notes">Notes *</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Add details about this activity..."
              rows={4}
              required
            />
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
