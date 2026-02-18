import React, { useState } from 'react';
import { Target, Plus, Code } from 'lucide-react';

const ProjectCard = ({ phase, industry, onAddToPortfolio }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!phase || !phase.projectTemplate) return null;

  // Adaptation logic: dictionary lookup or fallback
  const template = phase.projectTemplate;
  const adaptation = (template.industryAdaptation && (template.industryAdaptation[industry] || template.industryAdaptation['default'])) || template.desc;

  return (
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Active Protocol</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">{template.title}</h3>
        </div>
        <span className="bg-indigo-500/10 text-indigo-300 text-[10px] font-mono px-3 py-1.5 rounded-full border border-indigo-500/20 shadow-sm">
          {phase.duration}
        </span>
      </div>

      <div className="bg-slate-950/60 rounded-lg p-5 border border-white/5 mb-6 backdrop-blur-md shadow-inner">
        <p className="text-slate-300 text-sm leading-relaxed">
          <span className="text-emerald-400 font-mono text-[10px] uppercase block mb-3 tracking-wide flex items-center gap-2">
            <Target size={12} /> Mission Objective: {industry === 'zoho' ? 'ZOHO ENGINEER' : (industry ? industry.toUpperCase() : 'GENERAL')}
          </span>
          {adaptation}
        </p>
      </div>

      <div className="flex gap-3">
         <button
           onClick={() => setIsExpanded(!isExpanded)}
           className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2.5 rounded-lg text-xs font-semibold transition-all border border-white/5 hover:border-white/10 active:scale-95"
         >
           {isExpanded ? 'Collapse Intel' : 'View Tech Specs'}
         </button>
         <button
           onClick={onAddToPortfolio}
           className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/20 hover:shadow-indigo-500/30 active:scale-95"
         >
           <Plus size={14} /> Accept Mission
         </button>
      </div>

      {isExpanded && (
         <div className="mt-6 pt-6 border-t border-white/5 animate-in fade-in slide-in-from-top-2">
           <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 tracking-wide">Required Stack</h4>
           <div className="flex flex-wrap gap-2">
             {phase.tech.map(t => (
               <span key={t} className="text-[10px] px-3 py-1.5 bg-slate-800/80 text-indigo-300 rounded border border-white/5 flex items-center gap-1.5 shadow-sm">
                 <Code size={10} /> {t}
               </span>
             ))}
           </div>
         </div>
      )}
    </div>
  );
};

export default ProjectCard;
