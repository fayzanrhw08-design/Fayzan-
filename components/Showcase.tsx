
import React from 'react';
import { MOCK_PROJECTS, ICONS } from '../constants';

const Showcase: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">Project Showcase</h3>
          <p className="text-slate-400">Share what you've built and get feedback from the community.</p>
        </div>
        <button className="flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg font-bold shadow-lg shadow-indigo-600/20 transition-all">
          <ICONS.Plus />
          <span>Upload Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_PROJECTS.map((project) => (
          <div key={project.id} className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all flex flex-col">
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={project.thumbnail} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${i+10}/32/32`} className="w-8 h-8 rounded-full border-2 border-slate-900" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold">+12</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 text-white">
                  <span>⭐</span>
                  <span>{project.stars}</span>
                </div>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                {project.title}
              </h4>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex gap-2">
                  {project.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-slate-500">by <span className="text-slate-300">{project.author}</span></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Showcase;
