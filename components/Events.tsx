
import React from 'react';
import { MOCK_HACKATHONS } from '../constants';

const Events: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-white">Upcoming Events</h3>
        <p className="text-slate-400">Participate in hackathons to win prizes and badges.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {MOCK_HACKATHONS.map((event) => (
          <div key={event.id} className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-slate-700 transition-all">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  event.status === 'Live' ? 'bg-red-500/10 text-red-400 animate-pulse' : 'bg-indigo-500/10 text-indigo-400'
                }`}>
                  {event.status}
                </span>
                <span className="text-slate-500 text-sm">{event.date}</span>
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">{event.title}</h4>
              <p className="text-slate-400 max-w-xl">
                Join our latest community-driven challenge. Build innovative solutions using the latest tech stacks and compete for glory.
              </p>
            </div>
            
            <div className="bg-slate-800/50 rounded-xl p-4 md:w-64 text-center border border-slate-700/50">
               <span className="text-xs text-slate-500 block mb-1">Prize Pool</span>
               <span className="text-2xl font-bold text-indigo-400">{event.prize}</span>
               <button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 rounded-lg transition-colors">
                 Register Now
               </button>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="w-10 h-10 bg-indigo-600/20 text-indigo-400 rounded-lg flex items-center justify-center mb-4">
            🏆
          </div>
          <h5 className="text-lg font-bold text-white mb-2">Weekly Sprints</h5>
          <p className="text-sm text-slate-400">Short-term coding challenges focused on algorithms and optimization.</p>
        </div>
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="w-10 h-10 bg-indigo-600/20 text-indigo-400 rounded-lg flex items-center justify-center mb-4">
            🤝
          </div>
          <h5 className="text-lg font-bold text-white mb-2">Pair Jams</h5>
          <p className="text-sm text-slate-400">Network and find co-founders or coding partners for your next big idea.</p>
        </div>
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="w-10 h-10 bg-indigo-600/20 text-indigo-400 rounded-lg flex items-center justify-center mb-4">
            🎤
          </div>
          <h5 className="text-lg font-bold text-white mb-2">Tech Talks</h5>
          <p className="text-sm text-slate-400">Live sessions with industry experts and lead engineers from top companies.</p>
        </div>
      </div>
    </div>
  );
};

export default Events;
