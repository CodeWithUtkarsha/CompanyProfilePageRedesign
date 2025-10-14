import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Job } from './JobCard';
import { Users } from 'lucide-react';

interface PipelineModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
}

const pipelineStages = [
  { name: 'Applied', count: 12 },
  { name: 'Interview', count: 8 },
  { name: 'Offer', count: 3 },
  { name: 'Placed', count: 1 },
];

export function PipelineModal({ isOpen, onClose, job }: PipelineModalProps) {
  if (!job) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>{job.title} - Pipeline</DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <div className="flex gap-4">
            {pipelineStages.map((stage, index) => (
              <div key={stage.name} className="flex-1">
                <div 
                  className="rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
                  style={{ backgroundColor: 'var(--secondary)' }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[16px] font-[600]">{stage.name}</h4>
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[14px] font-[600]"
                      style={{ backgroundColor: 'var(--primary)', color: 'white' }}
                    >
                      {stage.count}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {Array.from({ length: Math.min(stage.count, 3) }).map((_, i) => (
                      <div 
                        key={i}
                        className="bg-white rounded p-2 text-[14px] flex items-center gap-2"
                      >
                        <Users className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
                        <span>Candidate {i + 1}</span>
                      </div>
                    ))}
                    {stage.count > 3 && (
                      <div className="text-[12px] text-center pt-1" style={{ color: 'var(--text-secondary)' }}>
                        +{stage.count - 3} more
                      </div>
                    )}
                  </div>
                </div>
                
                {index < pipelineStages.length - 1 && (
                  <div className="h-0.5 w-8 mx-auto my-2" style={{ backgroundColor: 'var(--border)' }} />
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 text-center text-[14px]" style={{ color: 'var(--text-secondary)' }}>
            Click on a stage to view candidate details
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
