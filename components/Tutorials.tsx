
import React from 'react';
import { MOCK_TUTORIALS } from '../constants';

const Tutorials: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-white">Interactive Tutorials</h3>
        <p className="text-slate-400">Upgrade your skills with community-vetted guides.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_TUTORIALS.map((tutorial) => (
          <div key={tutorial.id} className="flex bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:bg-slate-800/50 transition-all cursor-pointer">
            <div className="w-32 sm:w-48 shrink-0">
              <img src={tutorial.thumbnail} alt={tutorial.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex flex-col justify-center min-w-0">
              <span className={`text-[10px] font-bold uppercase mb-1 ${
                tutorial.level === 'Beginner' ? 'text-green-400' : 
                tutorial.level === 'Intermediate' ? 'text-indigo-400' : 'text-orange-400'
              }`}>
                {tutorial.level} • {tutorial.category}
              </span>
              <h4 className="text-white font-bold group-hover:text-indigo-400 transition-colors truncate">
                {tutorial.title}
              </h4>
              <div className="mt-4 flex items-center space-x-3 text-xs text-slate-500">
                <span className="flex items-center space-x-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span>{tutorial.duration}</span>
                </span>
                <span>•</span>
                <span>12.5k Enrolled</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Featured AI Mentor Section */}
      <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/20 rounded-2xl p-8 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-bold mb-4">
              <span className="animate-pulse">●</span>
              <span>AI Feature</span>
            </div>
            <h4 className="text-2xl font-bold text-white mb-4">AI Pair Programming Partner</h4>
            <p className="text-slate-400 mb-6">Stuck on a tutorial? Our AI moderator is available 24/7 to help you refactor code and explain complex concepts from any tutorial.</p>
            <button className="bg-white text-slate-950 px-6 py-2 rounded-lg font-bold hover:bg-indigo-50 transition-colors">
              Chat with Mentor
            </button>
          </div>
          <div className="w-48 h-48 bg-slate-800 rounded-full flex items-center justify-center border-4 border-indigo-500/20 shadow-2xl">
            <span className="text-6xl">🤖</span>
          </div>
        </div>
        {/* Decorative Circles */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Tutorials;
