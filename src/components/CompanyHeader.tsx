import { Building2, Globe, MapPin, Briefcase, User, Clock } from 'lucide-react';
import { Badge } from './ui/badge';

interface CompanyHeaderProps {
  company: {
    name: string;
    logo?: string;
    website: string;
    location: string;
    industry: string;
    owner: string;
    lastUpdated: string;
    status: 'Active' | 'Inactive';
  };
  stats: {
    jobs: number;
    candidates: number;
    activities: number;
  };
}

export function CompanyHeader({ company, stats }: CompanyHeaderProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex items-start justify-between">
        {/* Left Block */}
        <div className="flex gap-4">
          {/* Logo */}
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            {company.logo ? (
              <img src={company.logo} alt={company.name} className="w-16 h-16 rounded-full object-cover" />
            ) : (
              <Building2 className="w-8 h-8" style={{ color: 'var(--primary)' }} />
            )}
          </div>

          {/* Company Info */}
          <div className="flex flex-col gap-2">
            <div>
              <h1 className="text-[24px] font-[700] leading-[1.3] mb-2">{company.name}</h1>
              
              <div className="flex items-center gap-4 text-[14px] mb-2">
                <a 
                  href={`https://${company.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:underline"
                  style={{ color: 'var(--primary)' }}
                >
                  <Globe className="w-4 h-4" />
                  {company.website}
                </a>
                <span className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                  <MapPin className="w-4 h-4" />
                  {company.location}
                </span>
                <span className="flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                  <Briefcase className="w-4 h-4" />
                  {company.industry}
                </span>
              </div>

              <div className="flex items-center gap-4 text-[12px]" style={{ color: 'var(--text-tertiary)' }}>
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  Owner: {company.owner}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Last updated: {company.lastUpdated}
                </span>
              </div>
            </div>

            <div>
              <Badge 
                variant={company.status === 'Active' ? 'default' : 'secondary'}
                className={company.status === 'Active' ? 'bg-success hover:bg-success' : ''}
              >
                {company.status}
              </Badge>
            </div>
          </div>
        </div>

        {/* Right Block - Stats */}
        <div className="flex gap-4">
          <div className="w-[120px] h-[80px] bg-secondary rounded-lg p-3 flex flex-col items-center justify-center">
            <div className="text-[20px] font-[600]" style={{ color: 'var(--primary)' }}>{stats.jobs}</div>
            <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>Jobs</div>
          </div>
          <div className="w-[120px] h-[80px] bg-secondary rounded-lg p-3 flex flex-col items-center justify-center">
            <div className="text-[20px] font-[600]" style={{ color: 'var(--primary)' }}>{stats.candidates}</div>
            <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>Candidates</div>
          </div>
          <div className="w-[120px] h-[80px] bg-secondary rounded-lg p-3 flex flex-col items-center justify-center">
            <div className="text-[20px] font-[600]" style={{ color: 'var(--primary)' }}>{stats.activities}</div>
            <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>Activities</div>
          </div>
        </div>
      </div>
    </div>
  );
}
