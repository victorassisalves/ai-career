import React from 'react';
import { Trash2, Folder } from 'lucide-react';

const PortfolioSection = ({ items, onRemove }) => {
  if (!items || items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-slate-900/40 rounded-2xl border border-white/5 border-dashed">
        <Folder size={48} className="text-slate-700 mb-4" />
        <h4 className="text-slate-400 font-bold mb-1">Portfolio Empty</h4>
        <p className="text-slate-500 text-xs">Complete protocols to generate artifacts.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {items.map((item, idx) => (
        <div key={idx} className="bg-slate-900/60 border border-white/5 rounded-xl p-5 hover:border-indigo-500/30 transition-all group relative overflow-hidden">
           <div className="absolute top-0 right-0 p-20 bg-indigo-500/5 rounded-full blur-xl -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>

           <div className="flex justify-between items-start relative z-10">
             <div>
               <div className="flex items-center gap-2 mb-2">
                 <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">{item.date}</span>
                 {item.industry && (
                   <span className="text-[10px] font-bold text-slate-500 uppercase">{item.industry}</span>
                 )}
               </div>
               <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
               <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">{item.description}</p>
             </div>

             <button
               onClick={() => onRemove(item.id)}
               className="p-2 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
               title="Remove Artifact"
             >
               <Trash2 size={16} />
             </button>
           </div>
        </div>
      ))}
    </div>
  );
};

export default PortfolioSection;
