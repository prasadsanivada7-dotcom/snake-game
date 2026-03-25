/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Sparkles } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-fuchsia-500/30">
      {/* Background ambient glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-600/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              <Gamepad2 size={28} className="text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_10px_rgba(217,70,239,0.3)]">
              Neon Snake <span className="text-white">&</span> Synth
            </h1>
          </div>
          
          <div className="flex items-center gap-4 bg-gray-900/80 border border-cyan-500/30 px-6 py-3 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.2)] backdrop-blur-sm">
            <Sparkles size={24} className="text-cyan-400" />
            <div className="flex flex-col items-center justify-center">
              <span className="text-[12px] uppercase tracking-[0.3em] text-cyan-500 font-bold leading-none mb-1">Score</span>
              <div className="glitch-text" data-text={score.toString().padStart(4, '0')}>
                {score.toString().padStart(4, '0')}
                <span aria-hidden="true">{score.toString().padStart(4, '0')}</span>
                <span aria-hidden="true">{score.toString().padStart(4, '0')}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
          
          {/* Left: Music Player */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-end order-2 lg:order-1">
            <MusicPlayer />
          </div>

          {/* Right/Center: Game */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-start order-1 lg:order-2">
            <div className="relative w-full max-w-md">
              {/* Decorative elements around game */}
              <div className="absolute -inset-4 border border-cyan-500/20 rounded-xl pointer-events-none" />
              <div className="absolute -inset-8 border border-cyan-500/10 rounded-2xl pointer-events-none hidden md:block" />
              
              <SnakeGame onScoreUpdate={setScore} />
            </div>
          </div>

        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm uppercase tracking-widest">
          <p>Use Arrow Keys to play • Enjoy the Synthwave</p>
        </footer>
      </div>
    </div>
  );
}
