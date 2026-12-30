
import React, { useState, useEffect, useCallback, useRef } from 'react';

interface VoiceNavProps {
  onCommand: (page: string) => void;
}

const VoiceNav: React.FC<VoiceNavProps> = ({ onCommand }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [showTooltip, setShowTooltip] = useState(false);
  const timeoutRef = useRef<any>(null);

  const startListening = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser. Please use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('Listening...');
    };
    
    recognition.onend = () => {
      setIsListening(false);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setTranscript(''), 4000);
    };
    
    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript.toLowerCase();
      setTranscript(`Command: "${text}"`);
      
      let matched = false;
      if (text.includes('home')) { onCommand('home'); matched = true; }
      else if (text.includes('about')) { onCommand('about'); matched = true; }
      else if (text.includes('skill')) { onCommand('skills'); matched = true; }
      else if (text.includes('project')) { onCommand('projects'); matched = true; }
      else if (text.includes('ai') || text.includes('hub') || text.includes('core')) { onCommand('ai-hub'); matched = true; }
      else if (text.includes('contact') || text.includes('connect')) { onCommand('contact'); matched = true; }
      
      if (matched) {
        setTranscript(`Locating coordinate for: ${text.toUpperCase()}`);
      } else {
        setTranscript(`Unknown coordinate: "${text}"`);
      }
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      setTranscript(`Error: ${event.error}`);
    };

    recognition.start();
  }, [onCommand]);

  return (
    <div className="fixed bottom-8 left-8 z-[100] flex flex-col items-start gap-4">
      <div className="flex items-center gap-4">
        <div className="relative group">
          <button 
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onClick={startListening}
            className={`w-14 h-14 rounded-full border-2 transition-all flex items-center justify-center shadow-2xl ${
              isListening 
                ? 'bg-red-500/20 border-red-500 scale-110 shadow-red-500/40 animate-pulse' 
                : 'bg-cyan-500/10 border-cyan-500/50 hover:bg-cyan-500/30 hover:scale-110 shadow-cyan-500/20'
            }`}
          >
            {isListening ? (
              <div className="flex gap-1 items-center">
                <div className="w-1 h-3 bg-red-400 animate-bounce"></div>
                <div className="w-1 h-6 bg-red-400 animate-bounce [animation-delay:0.1s]"></div>
                <div className="w-1 h-3 bg-red-400 animate-bounce [animation-delay:0.2s]"></div>
              </div>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-cyan-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
              </svg>
            )}
          </button>
          
          {showTooltip && !isListening && (
            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 glass px-4 py-2 rounded-xl whitespace-nowrap text-[10px] text-cyan-400 font-bold tracking-[0.2em] pointer-events-none animate-in fade-in slide-in-from-left-2 uppercase border-cyan-500/30">
              VOICE_LINK: "GOTO PROJECTS"
            </div>
          )}
        </div>

        {transcript && (
          <div className="glass px-5 py-2.5 rounded-2xl border-cyan-500/40 text-[10px] text-cyan-100 font-mono shadow-xl animate-in fade-in slide-in-from-left-4 duration-300">
            <span className="text-cyan-500 mr-2 uppercase tracking-tighter">Nav_Status:</span> {transcript}
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceNav;
