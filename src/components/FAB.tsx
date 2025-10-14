import { Plus, Briefcase, UserPlus, Phone, FileText } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FABProps {
  onAddJob: () => void;
  onAddContact: () => void;
  onLogCall: () => void;
  onAddNote: () => void;
}

export function FAB({ onAddJob, onAddContact, onLogCall, onAddNote }: FABProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const shortcuts = [
    { icon: Briefcase, label: 'Add Job', onClick: onAddJob },
    { icon: UserPlus, label: 'Add Contact', onClick: onAddContact },
    { icon: Phone, label: 'Log Call', onClick: onLogCall },
    { icon: FileText, label: 'Add Note', onClick: onAddNote },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isExpanded && (
          <>
            {shortcuts.map((shortcut, index) => (
              <motion.button
                key={shortcut.label}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  shortcut.onClick();
                  setIsExpanded(false);
                }}
                className="flex items-center gap-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow pl-4 pr-5 py-3 group"
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  <shortcut.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-[14px] font-[500] whitespace-nowrap">{shortcut.label}</span>
              </motion.button>
            ))}
          </>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
        style={{ backgroundColor: 'var(--primary)' }}
      >
        <Plus 
          className={`w-6 h-6 text-white transition-transform ${isExpanded ? 'rotate-45' : ''}`} 
        />
      </button>
    </div>
  );
}
