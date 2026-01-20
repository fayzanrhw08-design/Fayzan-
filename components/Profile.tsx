
import React from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
        <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-2xl border-4 border-slate-800" />
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-3xl font-bold text-white mb-1">{user.name}</h3>
          <p className="text-indigo-400 font-medium mb-4">{user.role}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
             <div className="bg-slate-800 px-4 py-2 rounded-lg">
                <span className="text-xs text-slate-500 block">Reputation</span>
                <span className="font-mono font-bold text-white">{user.reputation}</span>
             </div>
             <div className="bg-slate-800 px-4 py-2 rounded-lg">
                <span className="text-xs text-slate-500 block">Badges Earned</span>
                <span className="font-mono font-bold text-white">{user.badges.length}</span>
             </div>
             <div className="bg-slate-800 px-4 py-2 rounded-lg">
                <span className="text-xs text-slate-500 block">Rank</span>
                <span className="font-mono font-bold text-white">#42</span>
             </div>
          </div>
        </div>
        <button className="px-6 py-2 border border-slate-700 hover:bg-slate-800 text-white rounded-lg font-bold transition-all">
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Badges */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="text-xl font-bold text-white">Badges & Achievements</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {user.badges.map(badge => (
              <div key={badge.id} className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl text-center group hover:border-indigo-500/50 transition-all">
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">{badge.icon}</div>
                <h5 className="font-bold text-white text-sm mb-1">{badge.name}</h5>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">{badge.dateEarned}</p>
              </div>
            ))}
            {/* Locked Badge Placeholder */}
            <div className="bg-slate-900/20 border border-dashed border-slate-800 p-6 rounded-xl text-center grayscale opacity-50">
                <div className="text-4xl mb-3">❓</div>
                <h5 className="font-bold text-slate-500 text-sm">Next Level</h5>
                <p className="text-[10px] text-slate-600 uppercase">Hidden</p>
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-white">Recent Activity</h4>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-start space-x-3 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0"></div>
                <p className="text-slate-400">
                  <span className="text-white font-medium">Earned</span> the "Helpful Mentor" badge for answering a React query.
                  <span className="block text-xs text-slate-600 mt-1">{i} day ago</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
