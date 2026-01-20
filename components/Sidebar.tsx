
import React from 'react';
import { View } from '../types';
import { ICONS } from '../constants';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, isOpen }) => {
  const navItems = [
    { view: View.FORUM, label: 'Forum Q&A', icon: ICONS.Forum },
    { view: View.SHOWCASE, label: 'Project Showcase', icon: ICONS.Showcase },
    { view: View.TUTORIALS, label: 'Tutorials', icon: ICONS.Tutorials },
    { view: View.EVENTS, label: 'Hackathons', icon: ICONS.Events },
    { view: View.PROFILE, label: 'My Profile', icon: ICONS.Profile },
  ];

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 transform
      lg:relative lg:translate-x-0
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-xl font-bold font-mono">DC</span>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            DevCircle
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all
                ${currentView === item.view 
                  ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
              `}
            >
              <item.icon />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer Info */}
        <div className="p-6 mt-auto border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-lg p-4 text-xs text-slate-500">
            <p className="mb-2">Logged in as</p>
            <div className="flex items-center space-x-2 text-slate-300">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>Developer Account</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
