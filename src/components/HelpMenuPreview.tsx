import { BookOpen, Video, MessageCircle, Keyboard, Puzzle } from 'lucide-react';
import { useState } from 'react';

export function HelpMenuPreview() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background p-12 pt-[64px]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-[32px] font-[700] mb-2">Frame 8: Help Menu Preview</h1>
          <p className="text-[16px]" style={{ color: 'var(--text-secondary)' }}>
            New dedicated help menu with 1-click access
          </p>
        </div>

        <div className="flex items-start gap-12">
          {/* Help Menu Dropdown */}
          <div className="flex-shrink-0">
            <div className="bg-white rounded-lg shadow-xl p-2 w-64">
              <HelpMenuItem 
                icon={BookOpen} 
                label="Help Articles" 
                isHovered={hoveredItem === 'articles'}
                onHover={() => setHoveredItem('articles')}
                onLeave={() => setHoveredItem(null)}
              />
              <HelpMenuItem 
                icon={Video} 
                label="Help Videos" 
                isHovered={hoveredItem === 'videos'}
                onHover={() => setHoveredItem('videos')}
                onLeave={() => setHoveredItem(null)}
              />
              <HelpMenuItem 
                icon={MessageCircle} 
                label="Contact Support" 
                isHovered={hoveredItem === 'support'}
                onHover={() => setHoveredItem('support')}
                onLeave={() => setHoveredItem(null)}
              />
              <HelpMenuItem 
                icon={Keyboard} 
                label="Keyboard Shortcuts" 
                isHovered={hoveredItem === 'shortcuts'}
                onHover={() => setHoveredItem('shortcuts')}
                onLeave={() => setHoveredItem(null)}
              />
              
              <div className="border-t border-border my-1" />
              
              <HelpMenuItem 
                icon={Puzzle} 
                label="Install Chrome Extension" 
                isHovered={hoveredItem === 'extension'}
                onHover={() => setHoveredItem('extension')}
                onLeave={() => setHoveredItem(null)}
              />
            </div>
          </div>

          {/* Annotation */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start gap-3 mb-6">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'var(--success)', opacity: 0.1 }}
                >
                  <div 
                    className="w-6 h-6 rounded-full"
                    style={{ backgroundColor: 'var(--success)' }}
                  />
                </div>
                <div>
                  <h3 className="text-[18px] font-[600] mb-2">66% Faster Help Access</h3>
                  <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                    Now users can access Help in <strong>1 click</strong> (previously 3).
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-[14px] font-[600]" style={{ color: 'var(--primary)' }}>1</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-[600] mb-1">Before: 3 clicks</p>
                    <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                      Profile Menu → Help Articles → Select Topic
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--success)' }}>
                    <span className="text-[14px] font-[600] text-white">2</span>
                  </div>
                  <div>
                    <p className="text-[14px] font-[600] mb-1">After: 1 click</p>
                    <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                      Help Icon (?) → Direct Access
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="text-[16px] font-[600] mb-3">Key Benefits</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--primary)' }} />
                    <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                      Reduced cognitive load - help resources are separate from account settings
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--primary)' }} />
                    <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                      Improved discoverability with dedicated "?" icon
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: 'var(--primary)' }} />
                    <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                      Faster resolution time for common queries
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HelpMenuItem({ 
  icon: Icon, 
  label, 
  isHovered, 
  onHover, 
  onLeave 
}: { 
  icon: any; 
  label: string; 
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <div 
      className={`flex items-center gap-3 px-3 py-2 rounded cursor-pointer transition-colors ${
        isHovered ? 'bg-secondary' : ''
      }`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <Icon className="w-4 h-4" style={{ color: isHovered ? 'var(--primary)' : 'var(--foreground)' }} />
      <span className="text-[14px]">{label}</span>
    </div>
  );
}
