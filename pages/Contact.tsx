
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-bold">Initialize <span className="text-cyan-400">Connection</span></h2>
        <p className="text-gray-400">Ready to discuss your next system architecture or AI integration?</p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2 space-y-8">
          <div className="space-y-6">
            <div className="glass p-6 rounded-2xl space-y-2 border-cyan-500/30">
              <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Email</div>
              <div className="text-white">nexus@engineer.ai</div>
            </div>
            <div className="glass p-6 rounded-2xl space-y-2 border-purple-500/30">
              <div className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">Location</div>
              <div className="text-white">San Francisco, CA // Remote</div>
            </div>
            <div className="glass p-6 rounded-2xl space-y-2 border-white/10">
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">GitHub</div>
              <div className="text-white">/nexus-architect</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          {submitted ? (
            <div className="glass p-12 rounded-3xl text-center space-y-6 border-green-500/30 animate-in zoom-in duration-500">
              <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold">Transmission Received</h3>
              <p className="text-gray-400">My AI co-pilot has indexed your message. I will respond manually within 24 hours.</p>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-xs text-cyan-400 italic">
                AI Suggestion: "Thank you for reaching out! Nexus is currently reviewing your project inquiry."
              </div>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-cyan-400 hover:text-cyan-300 text-sm font-bold underline"
              >
                Send another transmission
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass p-8 rounded-3xl space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Identity</label>
                <input 
                  type="text" 
                  required
                  placeholder="Your Name"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Frequency (Email)</label>
                <input 
                  type="email" 
                  required
                  placeholder="name@company.com"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Data Packet (Message)</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                  value={form.message}
                  onChange={(e) => setForm({...form, message: e.target.value})}
                />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 rounded-xl font-bold transition-all shadow-lg hover:shadow-cyan-500/20 disabled:opacity-50"
              >
                {loading ? 'Encrypting & Sending...' : 'Send Transmission'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
