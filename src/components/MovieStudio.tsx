import React, { useState } from 'react';
import { Film, Wand2, Loader2, Play } from 'lucide-react';
import { Button } from './ui/Button';
import { generateMovieScript, generateImage } from '../lib/gemini';
import { motion, AnimatePresence } from 'motion/react';

export function MovieStudio() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [posterUrl, setPosterUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResult(null);
    setPosterUrl(null);
    
    try {
      const scriptData = await generateMovieScript(prompt);
      setResult(scriptData);
      
      if (scriptData.imagePrompts && scriptData.imagePrompts.length > 0) {
        const url = await generateImage(scriptData.imagePrompts[0]);
        setPosterUrl(url);
      }
    } catch (err) {
      console.error(err);
      alert("Ocorreu um erro ao gerar o filme.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-8 pb-12 px-6 max-w-6xl mx-auto w-full">
      <div className="mb-12">
        <h2 className="font-sans text-4xl mb-4 font-light leading-tight">
          Estúdio de <span className="italic font-serif text-amber-500">Cinema AI</span>
        </h2>
        <p className="text-neutral-400">Descreva o filme dos seus sonhos. Nossa IA irá desenvolver o conceito, roteiro e estruturar seus 90 minutos de ação.</p>
      </div>

      <div className="glass-panel p-6 sm:p-8 rounded-2xl mb-12">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ex: Um thriller de ficção científica onde detetives investigam crimes que ainda não aconteceram, mas em uma sociedade subaquática..."
          className="w-full h-32 bg-transparent border-0 focus:ring-0 text-lg resize-none placeholder-neutral-500 mb-6 text-white outline-none"
        />
        <div className="flex justify-end">
          <Button onClick={handleGenerate} disabled={loading || !prompt} variant="accent" className="gap-2 px-8">
            {loading ? <Loader2 className="w-5 h-5 animate-spin text-neutral-950" /> : <Wand2 className="w-5 h-5 text-neutral-950" />}
            <span className="text-neutral-950">{loading ? "Renderizando Filme..." : "Gerar Filme"}</span>
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Sidebar with Poster */}
            <div className="lg:col-span-1 space-y-6">
              <div className="aspect-[2/3] w-full rounded-2xl bg-neutral-900 overflow-hidden relative border border-neutral-800">
                {posterUrl ? (
                  <img src={posterUrl} alt="Poster" className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-neutral-600 flex-col gap-4 p-6 text-center">
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <span className="text-sm">Gerando arte comercial...</span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-medium mb-1 leading-tight text-white">{result.title}</h3>
                    <div className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">{result.genres?.join(" • ")}</div>
                  </div>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl">
                <Button className="w-full gap-2 mb-4 bg-white text-black hover:bg-neutral-200" variant="default">
                  <Play className="w-4 h-4 fill-black text-black" />
                  Assistir Trailer (Simulado)
                </Button>
                <div className="text-sm text-neutral-400">
                  <span className="block mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">Logline:</span>
                  <span className="italic text-neutral-300">{result.logline}</span>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4 pb-2 border-b border-white/5">Personagens Principais</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {result.characters?.map((c: any, i: number) => (
                    <div key={i} className="glass-panel p-4 rounded-xl">
                      <div className="font-bold text-white mb-1">{c.name}</div>
                      <div className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-2">{c.role}</div>
                      <div className="text-sm text-neutral-400">{c.description}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4 pb-2 border-b border-white/5">Estrutura (90 Minutos)</h3>
                <div className="space-y-6">
                  {result.acts?.map((act: any, i: number) => (
                    <div key={i} className="relative pl-6 border-l-2 border-neutral-800">
                      <div className="absolute w-3 h-3 bg-amber-500 rounded-full -left-[7px] top-1"></div>
                      <div className="flex justify-between items-baseline mb-2">
                        <h4 className="font-bold text-lg text-white">Ato {act.actNumber}: {act.title}</h4>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 bg-neutral-900 px-2 py-1 rounded">{act.duration}</span>
                      </div>
                      <p className="text-neutral-400 text-sm leading-relaxed">{act.summary}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
