import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00FFFF] font-terminal overflow-hidden relative selection:bg-[#FF00FF] selection:text-black">
      <div className="static-noise"></div>
      <div className="scanlines"></div>
      
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col relative z-10">
        <header className="text-center mb-12 screen-tear">
          <h1 
            className="text-4xl md:text-6xl font-pixel tracking-tighter text-[#00FFFF] glitch-text"
            data-text="SYS.OP.PROTOCOL"
          >
            SYS.OP.PROTOCOL
          </h1>
          <p className="text-[#FF00FF] mt-4 font-terminal text-2xl tracking-widest border-b-2 border-[#FF00FF] inline-block pb-1">
            [ STATUS: AWAITING_INPUT ]
          </p>
        </header>

        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
          {/* Left/Top: Game */}
          <div className="flex-1 flex justify-center w-full">
            <SnakeGame />
          </div>

          {/* Right/Bottom: Music Player */}
          <div className="w-full lg:w-[400px] flex justify-center">
            <MusicPlayer />
          </div>
        </main>
      </div>
    </div>
  );
}
