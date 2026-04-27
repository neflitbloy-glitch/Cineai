import React, { useState } from 'react';
import { Music, Wand2, Loader2, Radio } from 'lucide-react';
import { Button } from './ui/Button';
import { generateMusicLyrics, generateImage } from '../lib/gemini';
import { motion, AnimatePresence } from 'motion/react';

export function MusicStudio() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResult(null);
    setCoverUrl(null);
    
    try {
      const musicData = await generateMusicLyrics(prompt);
      setResult(musicData);
      
      if (musicData.imagePrompt) {
        const url = await generateImage(musicData.imagePrompt);
        setCoverUrl(url);
      }
    } catch (err) {
      console.error(err);
      alert("Ocorreu um erro ao gerar a música.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-8 pb-12 px-6 max-w-5xl mx-auto w-full">
      <div className="mb-12">
        <h2 className="font-sans text-4xl mb-4 font-light leading-tight">
          Estúdio de <span className="italic font-serif text-blue-400">Música AI</span>
        </h2>
        <p className="text-neutral-400">Crie faixas musicais completas. Descreva a emoção, o gênero e os temas, e nós geraremos a letra e o conceito.</p>
      </div>

      <div className="glass-panel p-6 sm:p-8 rounded-2xl mb-12">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ex: Um synthwave nostálgico dos anos 80 sobre dirigir em uma rodovia deserta à meia-noite..."
          className="w-full h-24 bg-transparent border-0 focus:ring-0 text-lg resize-none placeholder-neutral-500 mb-6 outline-none text-white"
        />
        <div className="flex justify-end">
          <Button onClick={handleGenerate} disabled={loading || !prompt} className="gap-2 px-8 bg-blue-600 hover:bg-blue-500 text-white border-0">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
            {loading ? "Compondo..." : "Criar Música"}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start"
          >
            {/* Player UI */}
            <div className="glass-panel p-8 rounded-[32px] md:sticky md:top-32">
              <div className="aspect-square w-full sm:w-2/3 md:w-full mx-auto rounded-full bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden mb-8 relative">
                <div className="absolute inset-0 bg-blue-900/20 mix-blend-color animate-pulse" />
                {coverUrl ? (
                  <img src={coverUrl} alt="Album Cover" className="w-full h-full object-cover animate-[spin_20s_linear_infinite]" />
                ) : (
                  <div className="flex items-center justify-center h-full text-neutral-600">
                    <Radio className="w-12 h-12" />
                  </div>
                )}
                {/* Center hole for record feel */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-neutral-950 rounded-full border border-neutral-800" />
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-serif font-medium mb-1 text-white">{result.title}</h3>
                <p className="text-[10px] font-bold text-neutral-500 tracking-widest uppercase">{result.genre} • {result.mood}</p>
              </div>
              
              <div className="mt-8 flex justify-center gap-4">
                <Button className="w-full bg-white text-neutral-950 hover:bg-neutral-200">
                   Tocar Faixa (Simulado)
                </Button>
              </div>
            </div>

            {/* Lyrics */}
            <div className="space-y-8">
              <h4 className="text-xs uppercase tracking-widest font-bold text-neutral-500 border-b border-white/5 pb-2">Letra Original</h4>
              {result.lyrics?.map((part: any, i: number) => (
                <div key={i}>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-blue-400 mb-3">{part.section}</div>
                  <div className="font-serif text-xl leading-relaxed text-neutral-300">
                    {part.text.split('\\n').map((line: string, idx: number) => (
                      <React.Fragment key={idx}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
