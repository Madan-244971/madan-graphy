
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Neural <span className="text-cyan-400">Capabilities</span></h2>
        <p className="text-gray-400">Proficiency scores based on production deployments and real-world system architecture.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        {categories.map((cat) => (
          <div key={cat} className="space-y-8">
            <div className="flex items-center gap-4">
              <h3 className="text-xl font-bold uppercase tracking-widest text-white">{cat}</h3>
              <div className="flex-1 h-px bg-white/10"></div>
            </div>
            <div className="space-y-6">
              {SKILLS.filter(s => s.category === cat).map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-cyan-400 font-mono">{skill.proficiency}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.proficiency}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-8 glass rounded-3xl text-center border-purple-500/30">
        <h3 className="text-lg font-bold mb-2">Philosophy: Perpetual Learning</h3>
        <p className="text-sm text-gray-400 max-w-xl mx-auto italic">
          "The greatest capability in software engineering is not the mastery of a specific syntax, but the recursive ability to learn, adapt, and build scalable systems in an evolving landscape."
        </p>
      </div>
    </div>
  );
};

export default Skills;
