import React from 'react';
import { Lightbulb, X, Brain, TrendingUp, Target, BookOpen, ExternalLink } from 'lucide-react';

const InsightModal = ({ item, industry, onClose }) => {
  if (!item) return null;

  // Fallback if no specific explainer exists
  const explainer = item.explainer || {
    concept: "Advanced Agentic Concept",
    whatItIs: "A critical skill for modern AI engineering.",
    whyItMatters: "Essential for building robust, scalable systems in 2026.",
    zohoContext: "Apply this to optimize your Zoho integrations and automation workflows.",
    resources: []
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl animate-in zoom-in-95 duration-300">

        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-white/5 bg-gradient-to-r from-slate-900 to-slate-950 rounded-t-2xl">
          <div className="flex gap-4">
            <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400">
              <Lightbulb size={24} />
            </div>
            <div>
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">{explainer.concept}</div>
              <h3 className="text-xl font-bold text-white leading-tight">{item.label}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar space-y-6">

          {/* What is it */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
              <Brain size={16} className="text-emerald-400" />
              The Concept
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed bg-slate-900/50 p-4 rounded-lg border border-white/5">
              {explainer.whatItIs}
            </p>
          </div>

          {/* Why it matters */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
              <TrendingUp size={16} className="text-amber-400" />
              Strategic Value (2026)
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              {explainer.whyItMatters}
            </p>
          </div>

          {/* Industry Context */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
              <Target size={16} className="text-yellow-400" />
              Application in {industry === 'zoho' ? 'Zoho Ecosystem' : industry}
            </h4>
            <div className="bg-yellow-500/5 border border-yellow-500/10 p-4 rounded-lg">
              <p className="text-yellow-100/80 text-sm leading-relaxed">
                {explainer.zohoContext}
              </p>
            </div>
          </div>

          {/* Resources */}
          {explainer.resources && explainer.resources.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <BookOpen size={16} className="text-blue-400" />
                Curated Intelligence
              </h4>
              <div className="grid gap-2">
                {explainer.resources.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-white/5 hover:border-indigo-500/30 transition-all group"
                  >
                    <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{res.title}</span>
                    <ExternalLink size={14} className="text-slate-600 group-hover:text-indigo-400" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 bg-slate-950/50 rounded-b-2xl text-center">
          <p className="text-[10px] text-slate-600">
            Concierge Intelligence v2.1 • Contextualized for {industry}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InsightModal;
