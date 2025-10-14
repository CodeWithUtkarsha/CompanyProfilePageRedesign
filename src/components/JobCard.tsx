import { MapPin, User, Briefcase } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

export interface Job {
  id: string;
  title: string;
  location: string;
  jobType: string;
  contact: string;
  owner: string;
  status: 'Open' | 'Closed';
  candidatesCount: number;
  placedCount: number;
}

interface JobCardProps {
  job: Job;
  onViewPipeline: (job: Job) => void;
}

export function JobCard({ job, onViewPipeline }: JobCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-[18px] font-[600] leading-[1.3] mb-1">{job.title}</h3>
          <div className="flex items-center gap-3 text-[14px]" style={{ color: 'var(--text-secondary)' }}>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {job.location}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              {job.jobType}
            </span>
          </div>
        </div>
        <Badge 
          variant={job.status === 'Open' ? 'default' : 'secondary'}
          className={job.status === 'Open' ? 'bg-success hover:bg-success' : ''}
        >
          {job.status}
        </Badge>
      </div>

      <div className="flex items-center gap-4 mb-3 text-[14px]">
        <button className="hover:underline" style={{ color: 'var(--primary)' }}>
          {job.contact}
        </button>
        <span style={{ color: 'var(--text-tertiary)' }}>•</span>
        <span className="flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--text-tertiary)' }}>
          <User className="w-3.5 h-3.5" />
          {job.owner}
        </span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
          <span className="font-[500]">Candidates: {job.candidatesCount}</span>
          <span className="mx-2">|</span>
          <span className="font-[500]">Placed: {job.placedCount}</span>
        </div>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onViewPipeline(job)}
        >
          View Pipeline
        </Button>
      </div>
    </div>
  );
}
