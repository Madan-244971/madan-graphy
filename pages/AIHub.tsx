
import React, { useState, useRef } from 'react';
import { analyzeResume } from '../services/geminiService';
import { ATSResult } from '../types';

const AIHub: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<ATSResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError("File size too large. Please keep it under 5MB.");
        return;
      }
      setFile(selectedFile);
      setError(null);
      setResult(null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please select a resume file first.");
      return;
    }
    
    setAnalyzing(true);
    setError(null);
    setResult(null);
    
    try {
      const base64Data = await fileToBase64(file);
      const fileData = {
        data: base64Data,
        mimeType: file.type || 'application/pdf'
      };

      const data = await analyzeResume(fileData);
      if (data && typeof data.score === 'number') {
        setResult(data);
      } else {
        throw new Error("AI could not parse the resume structure correctly.");
      }
    } catch (e: any) {
      console.error(e);
      setError("Failed to analyze resume. Ensure the file is readable and try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-6xl mx-auto space-y-24">
      <section className="text-center space-y-4">
        <div className="text-cyan-500 text-[10px] font-bold uppercase tracking-[0.5em] mb-2">System // Intelligence</div>
        <h2 className="text-5xl md:text-7xl font-bold italic">ATS <span className="text-cyan-400">Optimizer</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
          The engine automatically detects your professional role and evaluates your resume against the highest current industry benchmarks.
        </p>
      </section>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Input Controls */}
        <div className="lg:col-span-6 space-y-8">
          <div className="glass p-8 rounded-[2rem] border-white/5 space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                Resume Data Transmission
              </label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center transition-all cursor-pointer min-h-[300px] ${
                  file ? 'border-cyan-500 bg-cyan-500/10' : 'border-white/10 hover:border-cyan-500/50 hover:bg-white/5'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.png,.jpg,.jpeg"
                  className="hidden"
                />
                
                {file ? (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-cyan-400">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="text-cyan-400 font-bold mb-1 truncate max-w-xs mx-auto">{file.name}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest">{(file.size / 1024).toFixed(1)} KB // READ_READY</div>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto text-gray-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">Drag & Drop Resume</div>
                    <p className="text-[10px] text-gray-600 uppercase">PDF, PNG, or JPEG up to 5MB</p>
                  </div>
                )}
              </div>
            </div>

            <button 
              onClick={handleAnalyze}
              disabled={analyzing || !file}
              className="w-full py-5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-20 rounded-2xl font-bold transition-all relative overflow-hidden shadow-2xl shadow-cyan-600/20 text-sm uppercase tracking-widest"
            >
              {analyzing ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Role Detection Active...
                </span>
              ) : 'Start Analysis'}
            </button>
            
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs text-center font-bold tracking-widest">
                [ERROR]: {error}
              </div>
            )}
          </div>
        </div>

        {/* Results Display */}
        <div className="lg:col-span-6">
          {result ? (
            <div className="glass p-8 rounded-[2rem] border-cyan-500/30 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="text-center mb-10">
                <div className="text-cyan-500 text-[10px] font-bold uppercase tracking-[0.5em] mb-4">Detection Summary</div>
                <h4 className="text-2xl font-bold text-white mb-2 italic tracking-tight">{result.identifiedRole}</h4>
                <div className="w-12 h-1 bg-cyan-500 mx-auto rounded-full mb-8"></div>
                
                <div className="relative inline-block">
                  <div className="text-8xl font-black text-white italic drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">{result.score}<span className="text-2xl text-cyan-500 ml-1">%</span></div>
                  <div className={`mt-4 px-6 py-1.5 rounded-full text-[10px] font-black border uppercase tracking-widest ${
                    result.score > 75 
                      ? 'bg-green-500/10 text-green-400 border-green-500/30' 
                      : 'bg-red-500/10 text-red-400 border-red-500/30'
                  }`}>
                    {result.score > 75 ? 'Strong Candidate Profile' : 'Needs Optimization'}
                  </div>
                </div>
              </div>

              <div className="space-y-10">
                <div className="space-y-4">
                  <h5 className="text-[10px] font-bold text-green-400 uppercase tracking-widest flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_#22c55e]"></span>
                    Key Competencies Found
                  </h5>
                  <ul className="space-y-3">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="text-xs text-gray-300 flex gap-3 leading-relaxed">
                        <span className="text-green-500 font-bold">•</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h5 className="text-[10px] font-bold text-red-400 uppercase tracking-widest flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444]"></span>
                    Competitive Disadvantages
                  </h5>
                  <ul className="space-y-3">
                    {result.weaknesses.map((w, i) => (
                      <li key={i} className="text-xs text-gray-300 flex gap-3 leading-relaxed">
                        <span className="text-red-500 font-bold">!</span>
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <h5 className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Architectural Recommendations</h5>
                  <ul className="space-y-4">
                    {result.recommendations.map((r, i) => (
                      <li key={i} className="text-xs text-white/80 bg-white/5 p-4 rounded-xl border border-white/5 leading-relaxed italic">
                        "{r}"
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 glass rounded-[2rem] border-dashed border-white/5 text-gray-600 opacity-40">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <div className="font-bold tracking-[0.3em] text-[10px] uppercase">Awaiting Transmission</div>
              <p className="text-[10px] mt-4 max-w-[240px] leading-relaxed uppercase">Upload your resume to begin the automated role detection and scoring sequence.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIHub;
