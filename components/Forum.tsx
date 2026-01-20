
import React from 'react';
import { MOCK_POSTS, ICONS } from '../constants';

const Forum: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">Latest Discussions</h3>
          <p className="text-slate-400">Ask questions, share knowledge, and solve bugs together.</p>
        </div>
        <button className="flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-indigo-600/20 transition-all">
          <ICONS.Plus />
          <span>New Question</span>
        </button>
      </div>

      <div className="grid gap-4">
        {MOCK_POSTS.map((post) => (
          <div 
            key={post.id} 
            className="group bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-indigo-500/50 transition-all cursor-pointer relative overflow-hidden"
          >
            {post.hasAISuggestion && (
              <div className="absolute top-0 right-0">
                <div className="bg-indigo-600 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-lg flex items-center space-x-1">
                  <ICONS.Sparkles />
                  <span>AI Solution Available</span>
                </div>
              </div>
            )}

            <div className="flex items-start space-x-4">
              <div className="flex flex-col items-center space-y-1 bg-slate-800/50 p-2 rounded-lg min-w-[50px]">
                <button className="text-slate-400 hover:text-indigo-400">▲</button>
                <span className="font-mono font-bold text-indigo-400">{post.upvotes}</span>
                <button className="text-slate-400 hover:text-red-400">▼</button>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors line-clamp-1">
                  {post.title}
                </h4>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {post.content}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-800/50 text-xs">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1 text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                      <span>{post.comments} comments</span>
                    </span>
                    <span className="text-slate-500">Posted by <span className="text-slate-300 font-medium">{post.author}</span> • {post.createdAt}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forum;
