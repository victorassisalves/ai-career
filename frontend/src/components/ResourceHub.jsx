import React from 'react';
import { ExternalLink } from 'lucide-react';

const RESOURCES = [
  { title: "Building Personalized Agents with ADK & Memory Bank", type: "Codelab", link: "https://codelabs.developers.google.com/" },
  { title: "The 2026 Guide to AI Agent Builders", type: "Report", link: "https://www.gartner.com/en/topics/artificial-intelligence" },
  { title: "Zoho Catalyst: Serverless Agent Hosting Guide", type: "Docs", link: "https://docs.catalyst.zoho.com/" },
  { title: "Google ADK Bidi-Streaming Guide (Audio/Video)", type: "Guide", link: "https://google.github.io/adk-python/" },
  { title: "Securing AI Agents: OWASP 2026 Standards", type: "Security", link: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" },
];

const ResourceHub = () => (
  <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 border border-white/5">
    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Learning Matrix</h4>
    <div className="space-y-3">
      {RESOURCES.map((res, i) => (
        <a
          key={i}
          href={res.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3 rounded-lg bg-slate-800/40 hover:bg-slate-800 border border-white/5 hover:border-indigo-500/20 transition-all group"
        >
          <div>
            <span className="text-[10px] text-indigo-400 font-mono block mb-0.5">{res.type}</span>
            <span className="text-xs text-slate-300 font-medium group-hover:text-white transition-colors line-clamp-1">{res.title}</span>
          </div>
          <ExternalLink size={12} className="text-slate-600 group-hover:text-indigo-400" />
        </a>
      ))}
    </div>
  </div>
);

export default ResourceHub;
