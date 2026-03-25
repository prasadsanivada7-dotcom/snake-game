import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Drift (AI Generated)',
    artist: 'SynthMind',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12'
  },
  {
    id: 2,
    title: 'Cybernetic Pulse (AI Generated)',
    artist: 'Neural Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05'
  },
  {
    id: 3,
    title: 'Digital Horizon (AI Generated)',
    artist: 'AlgoRhythm',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  return (
    <div className="bg-gray-900/80 backdrop-blur-md border border-fuchsia-500/30 rounded-xl p-6 shadow-[0_0_20px_rgba(217,70,239,0.15)] w-full max-w-md">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-gray-900 border border-fuchsia-500/50 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          <Music className="text-fuchsia-400 drop-shadow-[0_0_12px_rgba(217,70,239,1)]" size={32} />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-fuchsia-400 font-bold text-lg truncate drop-shadow-[0_0_5px_rgba(232,121,249,0.8)]">{currentTrack.title}</h3>
          <p className="text-gray-400 text-sm truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-gray-800 rounded-full mb-6 overflow-hidden">
        <div 
          className="h-full bg-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.8)] transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-4">
        <button onClick={prevTrack} className="text-fuchsia-500 hover:text-fuchsia-400 transition-colors drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]">
          <SkipBack size={24} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 flex items-center justify-center bg-gray-900 border border-fuchsia-500 text-fuchsia-400 rounded-full shadow-[0_0_15px_rgba(217,70,239,0.6)] transition-all transform hover:scale-105"
        >
          {isPlaying ? <Pause size={28} className="drop-shadow-[0_0_10px_rgba(217,70,239,1)]" /> : <Play size={28} className="ml-1 drop-shadow-[0_0_10px_rgba(217,70,239,1)]" />}
        </button>
        
        <button onClick={nextTrack} className="text-fuchsia-500 hover:text-fuchsia-400 transition-colors drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]">
          <SkipForward size={24} />
        </button>
      </div>
      
      {/* Track List */}
      <div className="mt-6 pt-4 border-t border-gray-800">
        <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-3 font-semibold">Playlist</h4>
        <div className="space-y-2">
          {TRACKS.map((track, idx) => (
            <button
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`w-full flex items-center justify-between p-2 rounded transition-colors ${
                idx === currentTrackIndex 
                  ? 'bg-fuchsia-900/30 text-fuchsia-300' 
                  : 'hover:bg-gray-800 text-gray-400'
              }`}
            >
              <div className="flex items-center gap-3 truncate">
                {idx === currentTrackIndex && isPlaying ? (
                  <Music className="text-fuchsia-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.8)] w-4 h-4 animate-pulse" />
                ) : (
                  <Music className="text-gray-500 w-4 h-4" />
                )}
                <span className="truncate text-sm">{track.title}</span>
              </div>
              <span className="text-xs opacity-50">{track.duration}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
