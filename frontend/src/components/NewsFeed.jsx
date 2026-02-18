import React from 'react';
import { Rss } from 'lucide-react';

const NEWS_ITEMS = [
  { id: 1, title: "Google ADK v1.25 Released", date: "Feb 11, 2026", tag: "Frameworks", summary: "Introduces 'Vibe Coding' support and enhanced A2A protocol for enterprise swarms.", source: "GitHub / Google", url: "https://github.com/google/adk-python/releases" },
  { id: 2, title: "Zoho Catalyst Adds Native MCP Support", date: "Feb 16, 2026", tag: "Zoho", summary: "Developers can now host Model Context Protocol servers directly on Catalyst serverless functions.", source: "Zoho Developer Blog", url: "https://www.zoho.com/catalyst/blog/" },
  { id: 3, title: "CrewAI Enterprise Grid Launch", date: "Jan 30, 2026", tag: "CrewAI", summary: "New RBAC and observability features for managing 1000+ agent swarms.", source: "CrewAI Press", url: "https://www.crewai.com" },
  { id: 4, title: "Deluge AI Assistant Goes Live", date: "Feb 14, 2026", tag: "DevTools", summary: "Writing complex integration scripts is now 80% faster with context-aware Deluge generation.", source: "Zoho Creator Updates", url: "https://www.zoho.com/creator/whats-new.html" },
];

const NewsFeed = () => (
  <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 h-full flex flex-col backdrop-blur-md">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
        <Rss size={16} /> Market Intelligence
      </h3>
      <span className="flex h-2 w-2 relative">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
    </div>

    <div className="space-y-4 overflow-y-auto custom-scrollbar flex-1 pr-2">
      {NEWS_ITEMS.map(item => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block p-4 rounded-xl bg-slate-800/20 hover:bg-slate-800/60 border border-white/5 hover:border-white/10 transition-all group"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-mono text-slate-500">{item.date}</span>
            <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">{item.tag}</span>
          </div>
          <h4 className="text-sm font-bold text-slate-200 mb-1 leading-tight group-hover:text-white transition-colors">{item.title}</h4>
          <p className="text-xs text-slate-500 mb-3 line-clamp-2 group-hover:text-slate-400 transition-colors">{item.summary}</p>

          <div className="flex items-center gap-1 text-[10px] text-slate-600 font-mono group-hover:text-emerald-500/70 transition-colors">
            <Rss size={10} />
            <span>Source: {item.source}</span>
          </div>
        </a>
      ))}
    </div>
  </div>
);

export default NewsFeed;
