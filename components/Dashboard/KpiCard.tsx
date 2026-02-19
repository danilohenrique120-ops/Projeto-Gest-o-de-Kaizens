
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  label: string;
  count: number;
  icon: LucideIcon;
  colorClass: string;
  iconColorClass: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ label, count, icon: Icon, colorClass, iconColorClass }) => {
  // Extract color for glow
  const glowColorMap: Record<string, string> = {
    'border-sky-500': 'rgba(14, 165, 233, 0.1)',
    'border-emerald-500': 'rgba(16, 185, 129, 0.1)',
    'border-amber-500': 'rgba(245, 158, 11, 0.1)',
    'border-red-500': 'rgba(239, 68, 68, 0.1)',
  };

  return (
    <div 
      className={`bg-[#0f172a] p-6 rounded-xl shadow-lg border-l-4 ${colorClass} transition-all hover:-translate-y-1 duration-200 border-t border-r border-b border-slate-800/50`}
      style={{ boxShadow: `0 4px 20px ${glowColorMap[colorClass] || 'rgba(0,0,0,0.3)'}` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
          <h3 className="text-3xl font-bold text-white mt-1">{count}</h3>
        </div>
        <div className={`p-3 rounded-xl ${iconColorClass} bg-opacity-20 shadow-inner`}>
          <Icon className={`w-8 h-8 ${iconColorClass.replace('bg-', 'text-')}`} />
        </div>
      </div>
    </div>
  );
};

export default KpiCard;