
import React from 'react';
import { TIMELINE, CAREER_OBJECTIVE } from '../constants';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-24">
      {/* Hero Section - Optimized Layout */}
      <section className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Profile Image Column - Now "Average" sized and to the side */}
        <div className="lg:col-span-5 relative group w-full max-w-md mx-auto lg:mx-0">
          <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group-hover:shadow-cyan-500/10 transition-all duration-700">
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1200" 
              alt="Data Analyst Professional Workstation" 
              className="w-full aspect-[3/4] object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
            />
            
            {/* Dynamic Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60"></div>
            
            {/* Scanline Effect Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

            <div className="absolute top-6 left-6 flex flex-col gap-2">
              <div className="glass px-3 py-1.5 rounded-full border-cyan-500/30 text-[9px] font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
                ID_VERIFIED // NX_842
              </div>
            </div>
            
            {/* Coordinate card removed as per user request */}
          </div>
          
          {/* Floating Neural Element - Scaled down */}
          <div className="absolute -bottom-6 -right-6 glass p-5 rounded-2xl border-cyan-500/30 hidden xl:block animate-bounce-slow shadow-2xl">
             <div className="text-[9px] text-cyan-400 font-bold uppercase tracking-[0.2em] mb-3">Logic_Stream</div>
             <div className="space-y-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-1 bg-white/5 rounded-full w-20 overflow-hidden">
                    <div 
                      className="h-full bg-cyan-500 rounded-full animate-[loading_3s_ease-in-out_infinite]"
                      style={{ animationDelay: `${i * 0.5}s` }}
                    ></div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Content Column - Now wider and more readable */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-bold italic tracking-tighter leading-tight">
              Data <span className="text-cyan-400">Analyst</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-medium">
              I decode the patterns hidden within chaos. My focus is on synthesizing high-volume datasets into coherent narratives, using statistical rigor and machine learning to forecast trends and optimize performance.
            </p>
          </div>
          
          <div className="glass bg-gradient-to-br from-cyan-500/[0.05] to-transparent border border-white/5 p-8 md:p-10 rounded-[2rem] relative overflow-hidden group shadow-xl transition-all hover:border-cyan-500/20">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 rounded-l-full"></div>
            
            <h3 className="text-[11px] font-bold text-cyan-400 uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
               Strategic Objective
            </h3>
            <p className="text-gray-200 text-lg md:text-xl leading-relaxed italic font-medium">
              "{CAREER_OBJECTIVE}"
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl border-white/5 hover:border-cyan-500/30 transition-all duration-300 group">
              <div className="text-cyan-400 font-bold text-[10px] mb-2 uppercase tracking-[0.3em] group-hover:translate-x-1 transition-transform">Precision Scrubbing</div>
              <p className="text-xs text-gray-400 leading-relaxed">Raw data is a liability until it is cleaned with mathematical rigor to remove environmental noise.</p>
            </div>
            <div className="glass p-6 rounded-2xl border-white/5 hover:border-purple-500/30 transition-all duration-300 group">
              <div className="text-purple-400 font-bold text-[10px] mb-2 uppercase tracking-[0.3em] group-hover:translate-x-1 transition-transform">Predictive Insight</div>
              <p className="text-xs text-gray-400 leading-relaxed">Transitioning from descriptive 'what' to predictive 'what if' using neural architectures.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="space-y-16 py-12">
        <div className="text-center space-y-4">
          <h3 className="text-4xl font-bold text-white tracking-tight">Development <span className="text-gray-500">Log</span></h3>
          <p className="text-[10px] text-cyan-500 uppercase tracking-[0.5em] font-bold">Chronological Progression History</p>
        </div>
        <div className="relative px-4">
          <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-transparent hidden md:block"></div>
          <div className="space-y-12">
            {TIMELINE.map((item, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center gap-10 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1 w-full">
                  <div className="glass p-7 rounded-[1.5rem] border-white/5 hover:neon-border-cyan transition-all duration-500 group relative overflow-hidden">
                    <div className="text-cyan-400 font-bold text-xl mb-1 group-hover:scale-105 transition-transform inline-block">{item.year}</div>
                    <div className="text-white text-base leading-snug">{item.event}</div>
                  </div>
                </div>
                <div className="w-5 h-5 bg-cyan-600 rounded-full border-4 border-gray-900 z-10 hidden md:block shadow-[0_0_15px_rgba(6,182,212,0.6)] animate-pulse"></div>
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 5s ease-in-out infinite;
        }
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default About;
