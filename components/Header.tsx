
import React from 'react';
import { View, User } from '../types';
import { ICONS } from '../constants';

interface HeaderProps {
  onMenuClick: () => void;
  currentView: View;
  user: User;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, currentView, user }) => {
  const getTitle = () => {
    switch (currentView) {
      case View.FORUM: return 'Community Forum';
      case View.SHOWCASE: return 'Project Showcase';
      case View.TUTORIALS: return 'Learning Hub';
      case View.EVENTS: return 'Hackathons & Events';
      case View.PROFILE: return 'User Dashboard';
      default: return 'DevCircle';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 md:px-6 md:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 text-slate-400 hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
          </button>
          <h2 className="text-xl md:text-2xl font-bold text-white hidden sm:block">{getTitle()}</h2>
        </div>

        <div className="flex items-center space-x-2 md:space-x-6">
          {/* Search Bar */}
          <div className="relative hidden md:block group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-indigo-400 transition-colors">
              <ICONS.Search />
            </div>
            <input 
              type="text" 
              placeholder="Search components, errors, or projects..."
              className="bg-slate-900 border border-slate-800 text-sm rounded-full pl-10 pr-4 py-2 w-64 lg:w-96 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* User Status */}
          <div className="flex items-center space-x-4 pl-4 border-l border-slate-800">
             <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-semibold text-white">{user.name}</span>
                <span className="text-xs text-indigo-400 font-mono">{user.reputation} Rep</span>
             </div>
             <img 
               src={user.avatar} 
               alt="User" 
               className="w-10 h-10 rounded-full border-2 border-indigo-500/30 p-0.5"
             />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
