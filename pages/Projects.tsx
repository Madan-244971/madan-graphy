
import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'Overview' | 'Architecture' | 'Source'>('Overview');
  const [activeFileIdx, setActiveFileIdx] = useState(0);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDialog();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const closeDialog = () => {
    setSelectedProject(null);
    setActiveTab('Overview');
    setActiveFileIdx(0);
    document.body.style.overflow = 'auto';
  };

  const openDialog = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  return (
    <div className="py-32 px-6 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <div className="text-cyan-500 text-[10px] font-bold uppercase tracking-[0.5em] mb-4">Coordinate // Vault</div>
        <h2 className="text-5xl md:text-7xl font-bold mb-6 italic">Software <span className="text-white">Artifacts</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed italic">
          "Architecture is code visualized. These artifacts represent the intersection of logic and intent."
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {PROJECTS.map((project) => (
          <button 
            key={project.id} 
            onClick={() => openDialog(project)}
            className="group glass rounded-3xl overflow-hidden text-left hover:neon-border-cyan transition-all duration-500 flex flex-col h-full border-white/5"
          >
            <div className="relative h-72 w-full overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-90"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">{project.title}</h3>
              </div>
            </div>
            
            <div className="p-8 space-y-6 flex-1">
              <p className="text-gray-400 text-sm italic font-medium">"{project.description}"</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.slice(0, 4).map(t => (
                  <span key={t} className="bg-cyan-500/5 border border-cyan-500/10 px-3 py-1 rounded-lg text-[10px] text-cyan-300 font-mono">
                    {t}
                  </span>
                ))}
              </div>
              <div className="pt-2 flex items-center text-cyan-400 text-[10px] font-bold uppercase tracking-[0.3em] gap-3">
                <span className="w-8 h-px bg-cyan-500"></span>
                Execute Deep Dive
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-[#030712]/95 backdrop-blur-xl animate-in fade-in duration-300" onClick={closeDialog}></div>
          <div className="relative glass w-full max-w-6xl h-[90vh] rounded-[2.5rem] overflow-hidden border-white/10 shadow-2xl animate-in zoom-in slide-in-from-bottom-8 duration-500 flex flex-col">
            <div className="p-6 md:px-12 md:py-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 shrink-0 bg-white/5">
              <h3 className="text-2xl font-bold text-white flex items-center gap-4">{selectedProject.title}</h3>
              <div className="flex items-center gap-4">
                <button onClick={closeDialog} className="w-10 h-10 glass rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all order-last md:order-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                <div className="flex bg-black/40 p-1.5 rounded-2xl border border-white/5">
                  {(['Overview', 'Architecture', 'Source'] as const).map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-2 rounded-xl text-[10px] font-bold transition-all uppercase tracking-widest ${activeTab === tab ? 'bg-cyan-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}>{tab}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {activeTab === 'Overview' && (
                <div className="grid lg:grid-cols-2 h-full">
                  <div className="relative h-64 lg:h-auto"><img src={selectedProject.image} alt="" className="w-full h-full object-cover opacity-50" /></div>
                  <div className="p-8 md:p-12 space-y-8">
                    <p className="text-gray-300 text-lg leading-relaxed italic border-l-2 border-cyan-500/40 pl-6">{selectedProject.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div><span className="text-cyan-500 font-bold uppercase text-[10px] tracking-widest block mb-2">Problem</span><p className="text-gray-400 text-xs">{selectedProject.problem}</p></div>
                      <div><span className="text-purple-500 font-bold uppercase text-[10px] tracking-widest block mb-2">Solution</span><p className="text-gray-400 text-xs">{selectedProject.solution}</p></div>
                    </div>
                    <div className="flex gap-4 pt-8">
                      {selectedProject.demoLink && <a href={selectedProject.demoLink} target="_blank" className="flex-1 px-8 py-5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all uppercase text-[10px] tracking-widest">Launch Demo</a>}
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'Architecture' && (
                <div className="p-12 space-y-12 animate-in fade-in slide-in-from-left-4">
                  <div className="glass p-8 rounded-3xl border-cyan-500/20"><p className="text-2xl font-bold text-white">{selectedProject.architecture?.flow}</p></div>
                  <div className="grid md:grid-cols-3 gap-8">{selectedProject.architecture?.logic.map((step, i) => (<div key={i} className="glass p-8 rounded-3xl border-white/5"><div className="text-3xl font-black text-white/10 mb-4">0{i+1}</div><p className="text-gray-300 text-xs">{step}</p></div>))}</div>
                </div>
              )}
              {activeTab === 'Source' && (
                <div className="h-full flex flex-col lg:flex-row animate-in fade-in slide-in-from-right-4">
                  <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-white/5 p-4 bg-black/20">
                    {selectedProject.files?.map((file, i) => (<button key={file.name} onClick={() => setActiveFileIdx(i)} className={`w-full text-left px-4 py-3 rounded-xl text-[10px] font-bold transition-all uppercase tracking-widest mb-2 ${activeFileIdx === i ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-gray-500'}`}>{file.name}</button>))}
                  </div>
                  <div className="flex-1 bg-black/40 p-6 font-mono overflow-auto"><pre className="text-xs text-gray-300 leading-relaxed"><code>{selectedProject.files?.[activeFileIdx].content}</code></pre></div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
