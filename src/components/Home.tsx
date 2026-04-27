import React, { useState } from 'react';
import { Film, Music, ChevronRight } from 'lucide-react';
import { Button } from './ui/Button';

export function Home({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-20 py-10 w-full min-h-[calc(100vh-10rem)]">
      {/* Hero Text */}
      <div className="text-center mb-12">
        <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Novo: Suporte para 90 Minutos em 4K</span>
        <h1 className="text-4xl md:text-6xl font-light leading-tight mb-4">
          Transforme ideias em <span className="italic font-serif">Longas-Metragens</span>
        </h1>
        <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
          Gere roteiro, imagem, som e música original gratuitamente com o motor de cinema neural CineAI.
        </p>
      </div>

      {/* Command Bar style buttons */}
      <div className="w-full max-w-2xl bg-neutral-900/80 backdrop-blur-xl border border-white/10 p-2 rounded-2xl shadow-2xl flex flex-col sm:flex-row gap-4 mb-4">
        <Button 
          onClick={() => onNavigate('movie')}
          variant="accent"
          className="flex-1 h-14"
        >
          <Film className="w-5 h-5 mr-2" />
          Gerar Filme
          <ChevronRight className="w-4 h-4 ml-1 opacity-80" />
        </Button>
        <Button 
          variant="outline"
          onClick={() => onNavigate('music')}
          className="flex-1 h-14 bg-neutral-800 hover:bg-neutral-700 text-white border-white/5"
        >
          <Music className="w-5 h-5 mr-2" />
          Criar Música
        </Button>
      </div>

      {/* Showcase / Quick Presets */}
      <div className="mt-16 w-full max-w-5xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">Criações da Comunidade (Grátis)</h3>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-neutral-700"></div>
            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
            <div className="w-2 h-2 rounded-full bg-neutral-700"></div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="aspect-video rounded-lg overflow-hidden bg-neutral-800 relative group cursor-pointer hover:ring-2 hover:ring-amber-500 transition-all">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-2 left-2 text-[10px] font-medium">
              <span className="block">O Último Guardião</span>
              <span className="text-neutral-400">Drama • 1h 24m</span>
            </div>
          </div>
          <div className="aspect-video rounded-lg overflow-hidden bg-neutral-800 relative group cursor-pointer hover:ring-2 hover:ring-amber-500 transition-all">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-2 left-2 text-[10px] font-medium">
              <span className="block">Neon Horizons</span>
              <span className="text-neutral-400">Sci-Fi • 45m</span>
            </div>
          </div>
          <div className="aspect-video rounded-lg overflow-hidden bg-neutral-800 relative group cursor-pointer hover:ring-2 hover:ring-amber-500 transition-all">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-2 left-2 text-[10px] font-medium">
              <span className="block">Jazz Night In Paris</span>
              <span className="text-neutral-400">Musical • 12m</span>
            </div>
          </div>
          <div 
            className="aspect-video rounded-lg overflow-hidden bg-neutral-800 relative border-2 border-amber-500 cursor-pointer hover:bg-neutral-700 transition-colors"
            onClick={() => onNavigate('movie')}
          >
            <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center text-center p-4">
               <div className="space-y-1">
                  <Film className="w-6 h-6 text-amber-500 mx-auto mb-2" />
                  <span className="text-[10px] block uppercase font-bold text-white">Novo Projeto</span>
                  <span className="text-[8px] text-neutral-500">Vagas de Render Grátis: 12 disponíveis</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
