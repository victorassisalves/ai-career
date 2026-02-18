import React, { useState, useEffect, useMemo } from 'react';
import { Brain, Terminal, Briefcase, Zap, CheckCircle, Info, ChevronRight, ArrowLeft, Lightbulb, Save } from 'lucide-react';
import api from '../services/api';
import InsightModal from '../components/InsightModal';
import NewsFeed from '../components/NewsFeed';
import ProgressBar from '../components/ProgressBar';
import ProjectCard from '../components/ProjectCard';
import ResourceHub from '../components/ResourceHub';
import PortfolioSection from '../components/PortfolioSection';
import Chat from '../components/Chat';

export default function Dashboard() {
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({ industry: null, completedItems: {}, portfolio: [] });
  const [curriculum, setCurriculum] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [activeTab, setActiveTab] = useState('roadmap');
  const [selectedInsight, setSelectedInsight] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        let storedId = localStorage.getItem('concierge_user_id');
        if (!storedId) {
            storedId = 'user_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('concierge_user_id', storedId);
        }
        setUserId(storedId);

        const [currRes, indRes, userRes] = await Promise.all([
          api.getCurriculum().then(res => res.data),
          api.getIndustries().then(res => res.data),
          api.getUser(storedId).then(res => res.data)
        ]);

        setCurriculum(currRes);
        setIndustries(indRes);

        // Transform backend response
        const progress = userRes.progress || {};
        setUserData({
            industry: progress.industry || null,
            completedItems: progress.completed_items || {},
            portfolio: userRes.portfolio || []
        });

      } catch (err) {
        console.error("Initialization Error", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const handleIndustrySelect = async (indId) => {
    if (!userId) return;
    try {
        // Backend handles upsert
        const currentCompleted = userData.completedItems[indId] || [];
        await api.updateProgress(userId, indId, { [indId]: currentCompleted }); // Note: simplified logic here, backend expects dict
        setUserData(prev => ({ ...prev, industry: indId }));
    } catch (err) {
        console.error("Update Industry Error", err);
    }
  };

  const toggleCurriculumItem = async (itemLabel) => {
    if (!userId || !userData.industry) return;

    const currentIndustry = userData.industry;
    const currentItems = userData.completedItems[currentIndustry] || [];
    let newItems;

    if (currentItems.includes(itemLabel)) {
        newItems = currentItems.filter(i => i !== itemLabel);
    } else {
        newItems = [...currentItems, itemLabel];
    }

    const newCompletedItemsMap = {
        ...userData.completedItems,
        [currentIndustry]: newItems
    };

    setUserData(prev => ({ ...prev, completedItems: newCompletedItemsMap }));

    try {
        await api.updateProgress(userId, currentIndustry, newCompletedItemsMap);
    } catch (err) {
        console.error("Update Progress Error", err);
    }
  };

  const addToPortfolio = async (phase) => {
    if (!userId) return;

    // Backend creates portfolio item
    const template = phase.projectTemplate;
    const itemData = {
        title: template.title,
        description: template.desc, // Ideally fetch adaptation but desc is safe fallback
        date: new Date().toLocaleDateString(),
        phase_id: phase.id,
        industry: userData.industry
    };

    try {
        const res = await api.addToPortfolio(userId, itemData);
        setUserData(prev => ({ ...prev, portfolio: [...prev.portfolio, res.data] }));
        setActiveTab('portfolio');
    } catch (err) {
        console.error("Add Portfolio Error", err);
    }
  };

  const removePortfolioItem = async (itemId) => {
    if (!userId) return;
    try {
        await api.removeFromPortfolio(userId, itemId);
        setUserData(prev => ({ ...prev, portfolio: prev.portfolio.filter(p => p.id !== itemId) }));
    } catch (err) {
        console.error("Remove Portfolio Error", err);
    }
  };

  const resetIndustry = async () => {
      // In POC, this just cleared local state for view. Backend likely keeps progress.
      setUserData(prev => ({ ...prev, industry: null }));
  };

  const totalItems = useMemo(() => {
    return curriculum.reduce((acc, year) => acc + year.phases.reduce((pAcc, phase) => pAcc + phase.items.length, 0), 0);
  }, [curriculum]);

  const currentPhase = useMemo(() => {
    if (!userData.industry || curriculum.length === 0) return null;
    const currentItems = userData.completedItems[userData.industry] || [];

    for (const year of curriculum) {
      for (const phase of year.phases) {
        const completedInPhase = phase.items.filter(i => currentItems.includes(i.label)).length;
        if (completedInPhase < phase.items.length) {
          return phase;
        }
      }
    }
    const lastYear = curriculum[curriculum.length - 1];
    return lastYear.phases[lastYear.phases.length - 1];
  }, [userData.completedItems, userData.industry, curriculum]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0a0a0c] text-white">
         <div className="flex flex-col items-center gap-4">
           <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
           <p className="text-sm font-mono text-slate-500 animate-pulse">INITIALIZING CONCIERGE PROTOCOLS...</p>
         </div>
      </div>
    );
  }

  if (!userData.industry) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] text-white flex flex-col items-center justify-center p-6">
        {/* Onboarding UI */}
        <div className="max-w-4xl w-full relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-4 bg-slate-900/50 border border-white/10 rounded-2xl mb-8 shadow-2xl backdrop-blur-xl">
              <Brain size={48} className="text-indigo-400" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500 tracking-tight">Career Agent <span className="text-indigo-400 font-mono text-3xl align-top">v2.1</span></h1>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Initializing 2026 Curriculum. Select your operational domain to calibrate project generation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind) => (
              <button
                key={ind.id}
                onClick={() => handleIndustrySelect(ind.id)}
                className="flex flex-col gap-4 p-6 bg-slate-900/40 border border-white/5 rounded-2xl hover:border-indigo-500/40 hover:bg-slate-900/80 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group text-left backdrop-blur-md relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 p-20 bg-gradient-to-br ${ind.id === 'zoho' ? 'from-yellow-500/5' : 'from-indigo-500/5'} to-transparent rounded-full blur-2xl -mr-10 -mt-10 group-hover:opacity-100 opacity-0 transition-opacity`}></div>

                <div className="flex justify-between items-start">
                  <span className="text-3xl filter grayscale group-hover:grayscale-0 transition-all duration-500">{ind.icon}</span>
                  <ChevronRight className="text-slate-700 group-hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" size={20} />
                </div>

                <div>
                  <h3 className={`font-bold text-lg text-slate-200 group-hover:${ind.color} transition-colors mb-1`}>{ind.label}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{ind.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 font-sans selection:bg-indigo-500/30">
        {selectedInsight && (
            <InsightModal
            item={selectedInsight}
            industry={userData.industry}
            onClose={() => setSelectedInsight(null)}
            />
        )}

        {/* Header */}
        <header className="border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-900/20 ring-1 ring-white/10">
                <Brain size={18} />
                </div>
                <div>
                <h1 className="font-bold text-white tracking-tight text-sm md:text-base">AI Career Concierge</h1>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mt-0.5 tracking-wide">
                    <span className="flex items-center gap-1.5"><span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span></span> ONLINE</span>
                    <span className="text-slate-700">|</span>
                    <span>AGENT ID: {userId.substring(0, 6).toUpperCase()}</span>
                </div>
                </div>
            </div>

            <div className="hidden md:flex items-center gap-8">
                <div className="flex items-center gap-3 text-sm bg-white/5 px-4 py-1.5 rounded-full border border-white/5 shadow-inner">
                <span className="text-slate-500 text-[10px] uppercase tracking-wider font-bold">Protocol</span>
                <div className="flex items-center gap-2">
                    <span className={`font-semibold text-xs ${industries.find(i => i.id === userData.industry)?.color}`}>
                    {industries.find(i => i.id === userData.industry)?.label}
                    </span>
                    <button onClick={resetIndustry} className="text-slate-500 hover:text-white transition-colors" title="Change Industry">
                    <ArrowLeft size={14} />
                    </button>
                </div>
                </div>
                <div className="w-56">
                <ProgressBar total={totalItems} current={(userData.completedItems[userData.industry] || []).length} />
                </div>
            </div>
            </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-10">
            <section className="mb-10 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-8 bg-gradient-to-br from-slate-900/50 to-slate-900/30 border border-white/5 rounded-2xl p-8 relative overflow-hidden backdrop-blur-md group hover:border-white/10 transition-all duration-500">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[80px] pointer-events-none -mr-16 -mt-16 group-hover:bg-indigo-600/15 transition-all duration-700"></div>
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
                            <Terminal size={12} /> Active Directive
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
                            <span className="text-slate-500 font-light block text-lg mb-1">Current Focus</span>
                            {currentPhase ? currentPhase.title : "Initialization"}
                        </h3>
                        <p className="text-slate-400 max-w-2xl text-base leading-relaxed font-light">
                            {currentPhase ? (
                                <>
                                System is tracking {currentPhase.duration} progress. Market analysis indicates high demand for {currentPhase.tech[0]} and {currentPhase.tech[1]}.
                                A specific {userData.industry === 'zoho' ? 'Zoho Ecosystem' : userData.industry} mission has been generated.
                                </>
                            ) : "Select a path to begin."}
                        </p>
                        </div>
                        <div className="flex flex-wrap gap-3 pt-8">
                        {['roadmap', 'project', 'portfolio'].map((tab) => (
                            <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border shadow-lg ${
                                activeTab === tab
                                ? 'bg-white text-black border-white hover:bg-slate-200'
                                : 'bg-slate-800/40 text-slate-400 border-white/5 hover:bg-slate-800 hover:text-white hover:border-white/20'
                            }`}
                            >
                            {tab}
                            </button>
                        ))}
                        </div>
                    </div>
                </div>
                <div className="md:col-span-4 h-full">
                    <NewsFeed />
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-8 space-y-8">
                    {activeTab === 'roadmap' && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-10">
                            {curriculum.map((year) => (
                                <div key={year.year} className="relative">
                                    <div className="sticky top-20 z-20 bg-[#0a0a0c]/95 backdrop-blur-xl py-4 border-b border-white/5 mb-6 flex items-center justify-between">
                                        <h3 className="text-2xl font-bold text-white tracking-tight">Year {year.year}</h3>
                                        <span className="text-xs text-indigo-400 font-mono uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">{year.goal}</span>
                                    </div>
                                    <div className="space-y-5">
                                        {year.phases.map((phase) => {
                                            const isCurrent = currentPhase && currentPhase.id === phase.id;
                                            const currentItems = userData.completedItems[userData.industry] || [];
                                            const isCompleted = phase.items.every(i => currentItems.includes(i.label));

                                            return (
                                                <div
                                                    key={phase.id}
                                                    className={`group rounded-2xl border p-6 transition-all duration-300 relative overflow-hidden ${
                                                    isCurrent
                                                        ? 'bg-slate-900/60 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.1)]'
                                                        : isCompleted
                                                        ? 'bg-slate-900/20 border-white/5 opacity-60 hover:opacity-100 hover:bg-slate-900/40'
                                                        : 'bg-slate-900/10 border-white/5 opacity-40 hover:opacity-60'
                                                    }`}
                                                >
                                                    {isCurrent && <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-purple-500"></div>}
                                                    <div className="flex justify-between items-start mb-6 pl-2">
                                                        <div>
                                                            <h4 className={`font-bold text-lg tracking-tight ${isCurrent ? 'text-white' : 'text-slate-300'}`}>
                                                            {phase.title}
                                                            </h4>
                                                            <div className="flex items-center gap-3 mt-2">
                                                                <span className="text-[10px] text-slate-400 font-mono bg-white/5 px-2 py-1 rounded border border-white/5">{phase.duration}</span>
                                                                {isCurrent && <span className="flex items-center gap-1.5 text-[10px] text-indigo-400 font-bold uppercase tracking-wider animate-pulse"><Zap size={12} /> In Progress</span>}
                                                            </div>
                                                        </div>
                                                        {isCompleted && <div className="p-2 bg-emerald-500/10 rounded-full text-emerald-500 border border-emerald-500/20"><CheckCircle size={20} /></div>}
                                                    </div>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-2">
                                                        {phase.items.map((item) => {
                                                            const checked = (userData.completedItems[userData.industry] || []).includes(item.label);
                                                            return (
                                                                <div key={item.id} className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-all duration-200 group/item ${
                                                                    checked
                                                                    ? 'bg-emerald-950/10 border-emerald-500/20'
                                                                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                                                                }`}>
                                                                    <label className="flex items-center gap-3 cursor-pointer flex-1 min-w-0">
                                                                        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all duration-300 shrink-0 ${
                                                                            checked
                                                                            ? 'bg-emerald-500 border-emerald-500 scale-110'
                                                                            : 'border-slate-600 group-hover/item:border-indigo-400'
                                                                        }`}>
                                                                            {checked && <CheckCircle size={14} className="text-black" />}
                                                                        </div>
                                                                        <input
                                                                            type="checkbox"
                                                                            className="hidden"
                                                                            checked={checked}
                                                                            onChange={() => toggleCurriculumItem(item.label)}
                                                                        />
                                                                        <span className={`text-sm font-medium truncate ${checked ? 'text-emerald-100/60 line-through decoration-emerald-500/30' : 'text-slate-300'}`}>
                                                                            {item.label}
                                                                        </span>
                                                                    </label>
                                                                    <button
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setSelectedInsight(item);
                                                                        }}
                                                                        className="p-1.5 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all"
                                                                        title="Concierge Insight"
                                                                    >
                                                                        <Info size={16} />
                                                                    </button>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    {activeTab === 'project' && (
                        <div className="animate-in fade-in zoom-in-95 duration-300">
                             <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                    <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                                    <Terminal size={20} />
                                    </div>
                                    Generated Mission Spec
                                </h3>
                                <div className="text-[10px] text-slate-500 font-mono bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                                    ID: {currentPhase ? currentPhase.id.toUpperCase() : "N/A"}-{userData.industry.toUpperCase().substring(0,4)}
                                </div>
                            </div>
                            <ProjectCard
                                phase={currentPhase}
                                industry={userData.industry}
                                onAddToPortfolio={() => addToPortfolio(currentPhase)}
                            />
                        </div>
                    )}
                    {activeTab === 'portfolio' && (
                        <div className="animate-in fade-in zoom-in-95 duration-300">
                             <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                    <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                                        <Briefcase size={20} />
                                    </div>
                                    Career Artifacts
                                </h3>
                                <button className="text-xs bg-white text-black hover:bg-slate-200 px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all font-bold shadow-lg shadow-white/5">
                                    <Save size={14} /> Export JSON
                                </button>
                            </div>
                            <PortfolioSection items={userData.portfolio} onRemove={removePortfolioItem} />
                        </div>
                    )}
                </div>

                {/* Right Column */}
                <div className="lg:col-span-4 space-y-6">
                    <Chat userId={userId} />
                    <ResourceHub />
                     {/* Motivation Quote */}
                    <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-2xl p-6 border border-indigo-500/10 relative overflow-hidden">
                        <div className="absolute -right-6 -bottom-6 text-indigo-500/10 rotate-12 transform scale-150">
                            <Lightbulb size={120} />
                        </div>
                        <p className="text-sm text-indigo-200/90 italic leading-relaxed font-serif relative z-10">
                            "In 2026, the '10x Engineer' isn't the one who codes the fastest, but the one who orchestrates the most capable swarm. Focus on architecture, not just syntax."
                        </p>
                        <div className="mt-4 text-[10px] text-indigo-400 font-mono uppercase tracking-wide flex items-center gap-2">
                            <span className="w-4 h-[1px] bg-indigo-400"></span> Career Agent System
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
  );
}
