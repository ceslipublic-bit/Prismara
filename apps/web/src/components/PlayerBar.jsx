import React from 'react';
import { Play, Pause, Mic2, Maximize2, SkipBack, SkipForward } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';
import { useAudioPlayerActions } from '@/contexts/AudioPlayerContext.jsx';

const PlayerBar = ({ 
  currentTrack, 
  isPlaying, 
  currentTime, 
  duration, 
  onPlayPause, 
  onSeek, 
  onLyricsToggle, 
  onExpand, 
  showLyrics 
}) => {
  const { handlePreviousTrack, handleNextTrack } = useAudioPlayerActions();

  if (!currentTrack) return null;

  const artworkUrl = currentTrack.artwork ? pb.files.getUrl(currentTrack, currentTrack.artwork) : null;

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-card/95 backdrop-blur-md border-t border-border z-[60] flex items-center px-2 sm:px-4 md:px-6 gap-2 shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
      
      {/* Left: Track Info & Artwork */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 sm:w-1/3 min-w-0">
        <div 
          onClick={onExpand} 
          className="touch-target w-12 h-12 sm:w-14 sm:h-14 bg-muted rounded-md cursor-pointer overflow-hidden relative group shrink-0 shadow-sm"
          role="button"
          aria-label="Expand player"
        >
          {artworkUrl ? (
            <img src={artworkUrl} alt={currentTrack.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary/50">
              <Mic2 className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center transition-all">
            <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
        </div>
        <div className="flex flex-col min-w-0 justify-center">
          <span className="font-semibold text-foreground truncate text-sm sm:text-base leading-tight">
            {currentTrack.title || 'Unknown Title'}
          </span>
          <span className="text-xs sm:text-sm text-muted-foreground truncate leading-tight">
            {currentTrack.artist || 'Unknown Artist'}
          </span>
        </div>
      </div>

      {/* Center: Playback Controls */}
      <div className="flex flex-col items-center justify-center flex-1 max-w-md min-w-[120px] mx-1 sm:mx-2">
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={handlePreviousTrack}
            className="touch-target w-10 h-10 sm:w-12 sm:h-12 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary flex items-center justify-center transition-colors shrink-0"
            aria-label="Previous track"
          >
            <SkipBack className="w-5 h-5" />
          </button>

          <button 
            onClick={onPlayPause} 
            className="touch-target w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-md shrink-0"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
          </button>

          <button 
            onClick={handleNextTrack}
            className="touch-target w-10 h-10 sm:w-12 sm:h-12 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary flex items-center justify-center transition-colors shrink-0"
            aria-label="Next track"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
        <div className="hidden sm:flex items-center gap-2 w-full text-xs font-medium text-muted-foreground mt-1">
          <span className="w-10 text-right shrink-0">{formatTime(currentTime)}</span>
          <input 
            type="range" 
            min="0" 
            max={duration || 100} 
            value={currentTime || 0} 
            onChange={(e) => onSeek(parseFloat(e.target.value))} 
            className="flex-1 h-1.5 accent-primary bg-secondary rounded-full appearance-none cursor-pointer hover:h-2 transition-all min-w-0" 
            aria-label="Seek"
          />
          <span className="w-10 text-left shrink-0">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right: Actions (Lyrics) */}
      <div className="flex justify-end items-center flex-1 sm:w-1/3 gap-1 sm:gap-2 lg:gap-3 shrink-0">
        <button 
          onClick={onLyricsToggle} 
          className={`touch-target rounded-full transition-colors flex items-center justify-center px-3 py-2 gap-1.5 ${showLyrics ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
          aria-label="Toggle Lyrics"
          title="Lyrics"
        >
          <Mic2 className="w-5 h-5" />
          <span className="hidden lg:inline text-sm font-medium">Lyrics</span>
        </button>
      </div>
    </div>
  );
};

export default PlayerBar;