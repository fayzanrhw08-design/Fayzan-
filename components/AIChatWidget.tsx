
import React, { useState, useRef, useEffect } from 'react';
import { Badge, AIResponse } from '../types';
import { ICONS } from '../constants';
import { getAIModeratorResponse } from '../services/geminiService';

interface AIChatWidgetProps {
  onAwardBadge: (badge: Badge) => void;
}

const AIChatWidget: React.FC<AIChatWidgetProps> = ({ onAwardBadge }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string, debug?: string}[]>([
    { role: 'ai', text: 'Hey there! I am your DevCircle moderator. Need help debugging or want to showcase a recent win?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    const response: AIResponse = await getAIModeratorResponse(userMessage);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { 
      role: 'ai', 
      text: response.message,
      debug: response.debugResult
    }]);

    if (response.action === 'award_badge' && response.badgeName) {
      const newBadge: Badge = {
        id: `b-${Date.now()}`,
        name: response.badgeName,
        icon: '💎',
        description: 'Awarded by AI for great contribution',
        dateEarned: new Date().toISOString().split('T')[0]
      };
      onAwardBadge(newBadge);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform
          ${isOpen ? 'bg-slate-800 rotate-90 scale-90' : 'bg-indigo-600 hover:bg-indigo-500 scale-100 hover:scale-110 shadow-indigo-600/30'}
        `}
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <ICONS.Sparkles />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-indigo-600 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">🤖</div>
              <div>
                <h4 className="text-white font-bold text-sm">DevCircle Assistant</h4>
                <p className="text-indigo-200 text-[10px] uppercase font-bold tracking-widest">Moderator Bot</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
               <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
               <span className="text-[10px] text-white/80 font-mono">ONLINE</span>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`
                  max-w-[85%] rounded-2xl p-3 text-sm
                  ${msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'}
                `}>
                  <p>{msg.text}</p>
                  {msg.debug && (
                    <div className="mt-2 p-2 bg-black/40 rounded border border-slate-700 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                      <code>{msg.debug}</code>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-800 text-slate-200 rounded-2xl rounded-tl-none p-3 border border-slate-700">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-100"></div>
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-800 bg-slate-900">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask for debug help or report a fix..."
                className="w-full bg-slate-800 border border-slate-700 text-sm rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-2 p-1.5 text-indigo-400 hover:text-indigo-300 disabled:opacity-50 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChatWidget;
