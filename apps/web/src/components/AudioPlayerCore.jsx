import React, { useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, AlertCircle, Music } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';
import { toast } from 'sonner';
import UnifiedHeartButton from '@/components/UnifiedHeartButton.jsx';
import { useAudioPlayerActions } from '@/contexts/AudioPlayerContext.jsx';

const AudioPlayerCore = ({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  tracks,
  currentTrackIndex,
  setIsExpanded,
  play,
  playTrack,
  pause,
  next,
  previous,
  seek,
  setCurrentTime,
  error,
  audioRef,
  onOpenUnifiedPayment
}) => {
  const { getNextTrack, getPreviousTrack } = useAudioPlayerActions();

  useEffect(() => {
    console.log("[AudioPlayerCore] Rendered. Track:", currentTrack?.title);
  }, [currentTrack]);

  const formatTime = (time) => {
    if (!isFinite(time) || isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAlbumClick = () => {
    if (currentTrack) {
      playTrack(currentTrack).catch((err) => {
        console.error(err);
        toast.error('Failed to play audio');
      });
    }
    
    if (typeof setIsExpanded === 'function') {
      setIsExpanded(true);
    }
  };

  const handleNext = () => {
    if (next) next();
    else getNextTrack();
  };

  const handlePrevious = () => {
    if (previous) previous();
    else getPreviousTrack();
  };

  if (!currentTrack && (!tracks || tracks.length === 0)) {
    return null;
  }

  const artworkUrl = currentTrack?.artwork 
    ? pb.files.getUrl(currentTrack, currentTrack.artwork) 
    : null;

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 min-h-[100px] bg-background/95 backdrop-blur-xl border-t border-border z-40 flex flex-col justify-center px-4 py-3 md:px-8 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] pointer-events-auto">
      
      <audio ref={audioRef} crossOrigin="anonymous" className="hidden" />

      {error && (
        <div className="w-full flex items-center justify-center gap-2 text-destructive bg-destructive/10 px-4 py-2 rounded-lg mb-3 break-words whitespace-normal">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row items-center gap-6 max-w-7xl mx-auto w-full">
        
        {/* Left: Artwork & Info */}
        <div className="flex items-center gap-4 w-full md:w-1/3 shrink-0">
          <button
            onClick={handleAlbumClick}
            className="group relative w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-xl overflow-hidden bg-muted cursor-pointer transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:outline-none z-10 pointer-events-auto shadow-md"
            aria-label="Expand player"
            title="Click to expand player"
          >
            {artworkUrl ? (
              <img 
                src={artworkUrl} 
                alt={currentTrack?.title} 
                className="w-full h-full object-cover transition-opacity group-hover:opacity-80 pointer-events-none"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary/10 pointer-events-none">
                <Music className="w-8 h-8" />
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 pointer-events-none">
              <span className="text-white text-xs font-medium bg-black/60 px-2 py-1 rounded-md">Expand</span>
            </div>
          </button>
          
          <div className="flex flex-col flex-1 min-w-0 py-1">
            <h4 className="text-base font-bold text-foreground break-words whitespace-normal leading-tight">
              {currentTrack?.title || 'Unknown Title'}
            </h4>
            <p className="text-sm text-muted-foreground break-words whitespace-normal mt-1 leading-snug">
              {currentTrack?.artist || 'Unknown Artist'}
            </p>
            {tracks && tracks.length > 0 && (
              <span className="text-xs text-[#D4AF37]/80 font-medium mt-2">
                Track {(currentTrackIndex || 0) + 1} of {tracks.length}
              </span>
            )}
          </div>
        </div>

        {/* Center: Controls & Progress */}
        <div className="flex flex-col items-center w-full md:w-1/3 gap-3 shrink-0 z-10 pointer-events-auto">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <button 
              onClick={handlePrevious}
              className="text-muted-foreground hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 p-3 rounded-full transition-all active:scale-95"
              aria-label="Previous track"
            >
              <SkipBack className="w-6 h-6" />
            </button>
            
            <button 
              onClick={() => isPlaying ? pause() : play()}
              className="bg-[#D4AF37] text-black w-14 h-14 flex items-center justify-center rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#D4AF37]/20"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
            </button>
            
            <button 
              onClick={handleNext}
              className="text-muted-foreground hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 p-3 rounded-full transition-all active:scale-95"
              aria-label="Next track"
            >
              <SkipForward className="w-6 h-6" />
            </button>
          </div>
          
          <div className="w-full flex items-center gap-3">
            <span className="text-xs text-muted-foreground w-10 text-right shrink-0 font-medium tabular-nums">
              {formatTime(currentTime)}
            </span>
            <input 
              type="range"
              dir="rtl"
              min="0"
              max={duration || 100}
              value={currentTime || 0}
              onChange={(e) => {
                const newTime = parseFloat(e.target.value);
                seek(newTime);
                setCurrentTime(newTime);
              }}
              className="flex-1 h-2 bg-muted rounded-full appearance-none cursor-pointer accent-[#D4AF37] focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:outline-none transition-all"
              style={{
                background: `linear-gradient(to left, #D4AF37 ${progressPercent}%, hsl(var(--muted)) ${progressPercent}%)`
              }}
              aria-label="Seek track"
            />
            <span className="text-xs text-muted-foreground w-10 shrink-0 font-medium tabular-nums">
              {formatTime(duration)}
            </span>
          </div>
        </div>
        
        {/* Right: Actions */}
        <div className="hidden md:flex w-full md:w-1/3 justify-end items-center gap-3 z-10 pointer-events-auto">
          {currentTrack && (
            <UnifiedHeartButton 
              track={currentTrack} 
              variant="outline" 
              onClick={onOpenUnifiedPayment} 
            />
          )}
        </div>

      </div>
    </div>
  );
};

export default AudioPlayerCore;