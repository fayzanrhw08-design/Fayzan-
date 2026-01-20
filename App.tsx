
import React, { useState, useEffect } from 'react';
import { View, User, Badge } from './types';
import { MOCK_USER, ICONS } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Forum from './components/Forum';
import Showcase from './components/Showcase';
import Tutorials from './components/Tutorials';
import Events from './components/Events';
import Profile from './components/Profile';
import AIChatWidget from './components/AIChatWidget';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.FORUM);
  const [user, setUser] = useState<User>(MOCK_USER);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleAddBadge = (newBadge: Badge) => {
    setUser(prev => ({
      ...prev,
      badges: [...prev.badges, newBadge],
      reputation: prev.reputation + 100
    }));
  };

  const renderView = () => {
    switch (currentView) {
      case View.FORUM: return <Forum />;
      case View.SHOWCASE: return <Showcase />;
      case View.TUTORIALS: return <Tutorials />;
      case View.EVENTS: return <Events />;
      case View.PROFILE: return <Profile user={user} />;
      default: return <Forum />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-200">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        currentView={currentView} 
        setCurrentView={(v) => { setCurrentView(v); setIsSidebarOpen(false); }} 
        isOpen={isSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)} 
          currentView={currentView}
          user={user}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>

      {/* Persistent AI Widget */}
      <AIChatWidget onAwardBadge={handleAddBadge} />
    </div>
  );
};

export default App;
