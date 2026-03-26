import React, { useState, useRef, useEffect } from 'react';
import { Track, DUMMY_TRACKS } from '../types';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  return (
    <div className="bg-black border-2 border-[#00FFFF] p-6 w-full max-w-md mx-auto flex flex-col items-center relative">
      {/* Decorative corner brackets */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#FF00FF]"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[#FF00FF]"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[#FF00FF]"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#FF00FF]"></div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleTrackEnded}
      />
      
      <div className="w-full border-b-2 border-[#FF00FF] pb-2 mb-6 flex justify-between items-end">
        <span className="text-[#FF00FF] font-pixel text-xs">AUDIO_STREAM</span>
        <span className="text-[#00FFFF] text-xl">CH_0{currentTrackIndex + 1}</span>
      </div>

      {/* Glitchy Art Placeholder */}
      <div className={`w-full h-32 border-2 border-[#00FFFF] bg-black flex items-center justify-center mb-6 relative overflow-hidden`}>
        {isPlaying ? (
          <div className="absolute inset-0 flex flex-col justify-between opacity-50">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-2 bg-[#FF00FF]" style={{ width: `${Math.random() * 100}%`, transform: `translateX(${Math.random() * 20}px)` }}></div>
            ))}
          </div>
        ) : (
          <div className="text-[#FF00FF] font-pixel text-sm">NO_SIGNAL</div>
        )}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#00FFFF_2px,#00FFFF_4px)] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Track Info */}
      <div className="text-center mb-8 w-full">
        <h2 className="text-2xl font-bold text-[#00FFFF] uppercase truncate">
          {currentTrack.title}
        </h2>
        <p className="text-[#FF00FF] text-lg mt-2">SRC: {currentTrack.artist}</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mb-8 w-full font-pixel text-sm">
        <button 
          onClick={handlePrev}
          className="px-3 py-2 border-2 border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-black transition-colors"
        >
          {'<<'}
        </button>
        
        <button 
          onClick={togglePlay}
          className="px-4 py-2 border-2 border-[#FF00FF] text-[#FF00FF] hover:bg-[#FF00FF] hover:text-black transition-colors w-32"
        >
          {isPlaying ? '[ PAUSE ]' : '[ PLAY ]'}
        </button>
        
        <button 
          onClick={handleNext}
          className="px-3 py-2 border-2 border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-black transition-colors"
        >
          {'>>'}
        </button>
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-4 w-full px-2">
        <button onClick={() => setIsMuted(!isMuted)} className="text-[#FF00FF] font-pixel text-xs w-16 text-left">
          {isMuted || volume === 0 ? 'VOL:00' : `VOL:${Math.round(volume * 99).toString().padStart(2, '0')}`}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="flex-1"
        />
      </div>
    </div>
  );
}
