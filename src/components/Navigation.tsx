import React from 'react';
import { Film, Music } from 'lucide-react';

export function Navigation({
  currentPage,
  onNavigate
}: {
  currentPage: string;
  onNavigate: (page: string) => void;
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-8 py-4 border-b border-white/5 bg-neutral-950/80 backdrop-blur-xl">
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => onNavigate('home')}
      >
        <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center transition-transform group-hover:scale-105">
          <Film className="w-5 h-5 text-neutral-950" />
        </div>
        <span className="text-xl font-bold tracking-tight uppercase">Cine<span className="text-amber-500">AI</span></span>
      </div>
      
      <div className="hidden md:flex gap-8 text-sm font-medium text-neutral-400">
        <button
          onClick={() => onNavigate('movie')}
          className={`transition-colors py-1 ${
            currentPage === 'movie' 
              ? 'text-white border-b-2 border-amber-500 -mb-2' 
              : 'hover:text-white border-b-2 border-transparent -mb-2'
          }`}
        >
          Estúdio de Filmes
        </button>
        <button
          onClick={() => onNavigate('music')}
          className={`transition-colors py-1 ${
            currentPage === 'music' 
              ? 'text-white border-b-2 border-amber-500 -mb-2' 
              : 'hover:text-white border-b-2 border-transparent -mb-2'
          }`}
        >
          Estúdio de Música
        </button>
      </div>
      
      <button className="bg-neutral-800 hover:bg-neutral-700 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-white transition-colors">
        Plano Pro
      </button>
    </nav>
  );
}
