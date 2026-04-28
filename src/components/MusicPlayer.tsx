import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Disc } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Cyber City Beats",
    artist: "AI Soundscape",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Neon Overdrive",
    artist: "AI Soundscape",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Synthwave Dreaming",
    artist: "AI Soundscape",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    // When track changes, play if it was already playing
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Playback failed:", e);
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIndex]);

  const togglePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Playback failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  const skipNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const skipPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const { currentTime, duration } = audioRef.current;
      if (!isNaN(duration)) {
        setProgress((currentTime / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    skipNext();
  };

  return (
    <div className="h-full w-full px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between py-4 md:py-0 gap-4 md:gap-0">
      <audio 
        ref={audioRef} 
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />

      {/* Left: Track Info */}
      <div className="flex items-center gap-4 w-full md:w-72 shrink-0">
        <div className="w-12 h-12 shrink-0 bg-[#1a1a1a] border border-[#333] flex items-center justify-center overflow-hidden relative">
          {isPlaying ? (
            <div className="flex items-end justify-center h-6 gap-0.5">
              <div className="w-1 bg-cyan-500 mx-px animate-[bounce_1s_infinite_ease-in-out_alternate]" style={{height: '60%'}}></div>
              <div className="w-1 bg-cyan-500 mx-px animate-[bounce_1.2s_infinite_ease-in-out_alternate]" style={{height: '100%'}}></div>
              <div className="w-1 bg-cyan-500 mx-px animate-[bounce_0.8s_infinite_ease-in-out_alternate]" style={{height: '40%'}}></div>
            </div>
          ) : (
            <div className="flex items-end justify-center h-6 opacity-30 gap-0.5">
              <div className="w-1 h-1 bg-cyan-500 mx-px"></div>
              <div className="w-1 h-1 bg-cyan-500 mx-px"></div>
              <div className="w-1 h-1 bg-cyan-500 mx-px"></div>
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold truncate text-gray-100">{currentTrack.title}</p>
          <p className="text-[10px] text-gray-500 uppercase truncate text-ellipsis">{currentTrack.artist} // {isPlaying ? 'STREAMING' : 'PAUSED'}</p>
        </div>
      </div>

      {/* Center: Controls & Progress */}
      <div className="flex flex-col items-center gap-2 flex-1 w-full max-w-[400px]">
        <div className="flex items-center gap-8 text-cyan-400">
          <button 
            onClick={skipPrev}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={togglePlayPause}
            className="w-12 h-12 rounded-full border-2 border-cyan-500 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:bg-[#111] transition-all"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
          </button>
          <button 
            onClick={skipNext}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
        
        <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden relative">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-lime-400"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Right: Volume */}
      <div className="w-full md:w-72 flex justify-center md:justify-end items-center gap-6 shrink-0">
        <div className="flex gap-2 items-center w-full max-w-[150px]">
          <span className="text-[10px] text-gray-500 font-bold uppercase">VOL</span>
          <div className="flex-1 h-1 bg-gray-800 relative group cursor-pointer rounded-full overflow-hidden">
             <div 
                className="absolute top-0 left-0 h-full bg-gray-400 pointer-events-none group-hover:bg-white transition-colors"
                style={{ width: `${volume * 100}%` }}
             ></div>
             <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>
        <button className="hidden md:flex p-2 border border-[#333] text-[10px] uppercase font-bold tracking-tighter text-gray-400 hover:text-white hover:border-gray-500 transition-colors">
          MENU
        </button>
      </div>

    </div>
  );
}
