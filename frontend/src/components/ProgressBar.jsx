import React from 'react';

const ProgressBar = ({ total, current }) => {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="w-full group">
      <div className="flex justify-between text-[10px] text-slate-500 font-mono mb-1.5 uppercase tracking-wider">
        <span>Progress</span>
        <span className="text-emerald-400 font-bold group-hover:text-emerald-300 transition-colors">Architect Level {percent}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
        <div
          className="h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-400 transition-all duration-700 ease-out relative group-hover:shadow-[0_0_10px_rgba(16,185,129,0.4)]"
          style={{ width: `${percent}%` }}
        >
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
