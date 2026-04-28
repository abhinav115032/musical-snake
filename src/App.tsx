import React, { useState, useEffect } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Sparkles } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);

  // Click anywhere to activate game (if not interacting with music player)
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Very basic loose focus management:
      // If click target is an input or button (like the music player), don't set game active.
      const target = e.target as HTMLElement;
      if (target.closest('button') || target.closest('input')) {
        setGameActive(false);
      } else {
        setGameActive(true);
      }
    };
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  return (
    <div className="h-screen w-full bg-[#050505] text-gray-100 flex flex-col overflow-hidden font-sans border-4 border-[#121212]">
      
      {/* Header */}
      <header className="h-16 shrink-0 flex items-center justify-between px-4 sm:px-8 bg-[#0a0a0a] border-b border-[#222]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm shadow-[0_0_15px_rgba(6,182,212,0.6)] flex items-center justify-center">
             <Gamepad2 className="w-5 h-5 text-black" />
          </div>
          <h1 className="text-xl font-bold tracking-widest text-cyan-400 m-0 leading-none">
            NEON<span className="text-magenta-500">WAVE</span> STRIKE
          </h1>
        </div>
        
        {/* Score Display (Top Right) */}
        <div className="flex gap-4 sm:gap-8 items-center">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-gray-500">Session Score</p>
            <p className="text-xl sm:text-2xl font-mono text-lime-400 leading-none">
              {score.toString().padStart(6, '0')}
            </p>
          </div>
          <div className="hidden sm:block h-8 w-px bg-gray-800"></div>
          <div className="hidden sm:block text-right">
            <p className="text-[10px] uppercase tracking-widest text-gray-500">High Score</p>
            <p className="text-xl sm:text-2xl font-mono text-cyan-400 leading-none">
              {(Math.max(score, 12500)).toString().padStart(6, '0')}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Side: Info */}
        <aside className="w-72 bg-[#080808] border-r border-[#222] p-6 flex-col gap-6 shrink-0 z-10 hidden lg:flex overflow-y-auto w-full max-w-[288px]">
          <section>
             <h3 className="text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-4 flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-cyan-500" />
                SYSTEM DIRECTIVES
             </h3>
             <div className="flex flex-col gap-3">
               <div className="p-3 bg-[#111] border-l-2 border-cyan-500 rounded-r shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                 <p className="text-sm font-medium text-gray-100 mb-1">Navigation Controls</p>
                 <p className="text-[10px] text-gray-400 leading-relaxed uppercase">Use WASD or Arrow Keys to change direction.</p>
               </div>
               <div className="p-3 bg-transparent border-l-2 border-[#222] rounded-r">
                 <p className="text-sm font-medium text-gray-400 mb-1">Growth Mechanism</p>
                 <p className="text-[10px] text-gray-500 leading-relaxed uppercase">Consume rose nodes to expand length and gain 10 points.</p>
               </div>
               <div className="p-3 bg-transparent border-l-2 border-[#222] rounded-r">
                 <p className="text-sm font-medium text-gray-400 mb-1">Collision Rules</p>
                 <p className="text-[10px] text-gray-500 leading-relaxed uppercase">Avoid edge boundaries and self-intersection to prevent critical failure.</p>
               </div>
             </div>
          </section>

          <section className="mt-auto">
            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-900/20 to-transparent border border-cyan-500/30">
              <p className="text-[11px] text-cyan-300 font-bold mb-2 uppercase tracking-tighter">Tactical Intel</p>
              <p className="text-xs text-gray-400 leading-relaxed">Ensure music module remains active for optimal immersion. Clicking outside the game grid triggers focus loss.</p>
            </div>
          </section>
        </aside>

        {/* Center: Game Area */}
        <section className="flex-1 relative flex items-center justify-center bg-[radial-gradient(circle_at_center,_#111_0%,_#050505_100%)] overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
          
          <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-[600px] gap-6 px-4">
            
            <SnakeGame onScoreUpdate={setScore} isActive={gameActive} />

            {/* Status Footer */}
            <div className="flex items-center justify-between w-full px-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full shadow-[0_0_10px_currentColor] ${gameActive ? 'bg-lime-400 text-lime-400' : 'bg-rose-500 text-rose-500'}`}></div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                  {gameActive ? 'SYS.LINK_ACTIVE' : 'SYS.LINK_SEVERED'}
                </span>
              </div>
              {!gameActive && (
                <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest animate-pulse border border-cyan-500/50 px-2 py-1 rounded bg-cyan-500/10">Re-engage Input</span>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* Footer / Music Player */}
      <footer className="h-auto md:h-24 shrink-0 bg-[#0a0a0a] border-t border-[#222]">
         <MusicPlayer />
      </footer>

    </div>
  );
}
