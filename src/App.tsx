import React, { useState } from 'react';
import { Home } from './components/Home';
import { MovieStudio } from './components/MovieStudio';
import { MusicStudio } from './components/MusicStudio';
import { Navigation } from './components/Navigation';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans flex flex-col selection:bg-amber-500/30">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-1 relative flex flex-col pt-16 mt-4">
        <div className="fixed top-20 left-10 w-64 h-64 bg-amber-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
        <div className="fixed bottom-20 right-10 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
        
        <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto flex flex-col p-4 mb-16">
          {currentPage === 'home' && <Home onNavigate={setCurrentPage} />}
          {currentPage === 'movie' && <MovieStudio />}
          {currentPage === 'music' && <MusicStudio />}
        </div>
      </main>

      {/* Bottom Status Bar */}
      <footer className="px-8 py-3 bg-neutral-900 border-t border-white/5 flex items-center justify-between text-[10px] text-neutral-500 uppercase tracking-widest font-semibold z-10 relative">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Status: Servidores Prontos
          </div>
          <div className="hidden sm:block">GPU: NVIDIA A100 x 4 Active</div>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-white transition-colors hidden sm:block">API de Áudio</a>
          <span className="text-white font-bold tracking-normal italic hidden md:block">Powered by CinemaCore v4.0</span>
        </div>
      </footer>
    </div>
  );
}
