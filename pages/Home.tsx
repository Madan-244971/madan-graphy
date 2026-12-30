
import React from 'react';

const Home: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
      <div className="space-y-8 max-w-4xl relative z-10 flex flex-col items-center">
        {/* Profile Thumbnail */}
        <div className="relative mb-4 group animate-in fade-in zoom-in duration-1000">
          <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-cyan-500 to-purple-500 animate-spin-slow">
            <div className="w-full h-full rounded-full bg-[#030712] flex items-center justify-center">
               {/* Inner spinning ring placeholder */}
            </div>
          </div>
          <div className="absolute inset-1 rounded-full overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200" 
              alt="Nexus Profile" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 glass px-2 py-1 rounded-lg border-cyan-500/50 text-[8px] font-bold text-cyan-400 uppercase tracking-tighter shadow-lg">
            ID: NX-842
          </div>
        </div>

        <div className="inline-block glass px-4 py-2 rounded-full border border-cyan-500/30 text-cyan-400 text-[10px] font-bold tracking-[0.4em] mb-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          NEXUS_COORD // 0.0.HOME
        </div>
        
        <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-none italic">
          Data <span className="text-cyan-400">Analyst</span><br />
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Decision Intelligence</span>
        </h1>
        
        <div className="space-y-2">
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-medium">
            Decoding patterns within the noise. I specialize in predictive analytics and high-fidelity visualizations that transform raw data into strategic advantage.
          </p>
          <p className="text-[9px] text-cyan-500/60 uppercase tracking-[0.5em] animate-pulse">
            Mission: Bridging raw data with strategic clarity
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 mt-12">
          <button 
            onClick={() => onNavigate('Projects')}
            className="px-10 py-4 bg-cyan-600 hover:bg-cyan-500 rounded-2xl font-bold transition-all shadow-xl shadow-cyan-600/20 flex items-center gap-3 group text-sm uppercase tracking-widest"
          >
            Access Data Vault
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          <button 
            onClick={() => onNavigate('AI Hub')}
            className="px-10 py-4 glass border border-white/10 hover:border-cyan-500/50 rounded-2xl font-bold transition-all text-sm uppercase tracking-widest"
          >
            Analytic Core
          </button>
        </div>

        {/* Social Connections */}
        <div className="flex justify-center items-center gap-8 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2"
          >
            <div className="w-12 h-12 glass rounded-full flex items-center justify-center border-white/10 group-hover:border-cyan-400 group-hover:neon-border-cyan transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-cyan-400 transition-colors">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </div>
            <span className="text-[8px] font-bold text-gray-500 group-hover:text-cyan-400 uppercase tracking-[0.3em] transition-colors">GitHub</span>
          </a>

          <div className="w-px h-8 bg-white/5"></div>

          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2"
          >
            <div className="w-12 h-12 glass rounded-full flex items-center justify-center border-white/10 group-hover:border-purple-500 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] border-purple-500/0 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:text-purple-400 transition-colors">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </div>
            <span className="text-[8px] font-bold text-gray-500 group-hover:text-purple-400 uppercase tracking-[0.3em] transition-colors">LinkedIn</span>
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
        <span className="text-[10px] tracking-[0.3em] font-bold uppercase text-gray-500">Scroll Journey</span>
        <div className="w-px h-16 bg-gradient-to-b from-cyan-500 to-transparent"></div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
