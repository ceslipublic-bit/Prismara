import React, { useEffect, useState } from 'react';
import { X, Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';
import LyricsPanel from './LyricsPanel.jsx';
import AlbumBuyButton from './AlbumBuyButton.jsx';
import BuyTrackModal from './BuyTrackModal.jsx';

const FullPlayerOverlay = ({
  currentTrack,
  isExpanded,
  setIsExpanded,
  isPlaying,
  play,
  pause,
  next,
  previous,
  currentTime,
  duration,
  seek,
  setCurrentTime,
  audioRef
}) => {
  const [trackDetails, setTrackDetails] = useState(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (isExpanded && currentTrack?.id) {
      pb.collection('unified_music_library').getOne(currentTrack.id, { $autoCancel: false })
        .then(res => {
          if (isMounted) setTrackDetails(res);
        })
        .catch(err => {
          console.error('Error fetching track details for full player overlay:', err);
          if (isMounted) setTrackDetails(null);
        });
    }
    return () => { isMounted = false; };
  }, [isExpanded, currentTrack]);

  if (!isExpanded || !currentTrack) return null;

  const formatTime = (time) => {
    if (!isFinite(time) || isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // FIXED: getUrl -> getURL
  const artworkUrl = currentTrack.artwork 
    ? pb.files.getURL(currentTrack, currentTrack.artwork) 
    : null;

  return (
    <div className="fixed inset-0 z-[60] bg-background flex flex-col pointer-events-auto animate-in slide-in-from-bottom-full duration-300">
      
      {/* Close Button - Absolute top right, highest z-index */}
      <button 
        onClick={() => setIsExpanded(false)}
        className="absolute top-4 right-4 z-[70] p-3 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-all focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none cursor-pointer shadow-lg"
        aria-label="Close full player"
      >
        <X className="w-6 h-6 md:w-8 md:h-8" />
      </button>

      {/* Section 1 (Top): Album artwork container */}
      <div className="flex-shrink-0 w-full h-[40vh] md:h-[50vh] bg-muted relative z-10">
        <AlbumBuyButton
          trackId={currentTrack.id}
          trackPrice={trackDetails?.price || 1.00}
          trackTitle={currentTrack.title}
          onBuyClick={() => setIsBuyModalOpen(true)}
          className="w-full h-full"
        >
          {artworkUrl ? (
            <img 
              src={artworkUrl} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary/10">
              <Music className="w-24 h-24 text-muted-foreground/30" />
            </div>
          )}
        </AlbumBuyButton>
      </div>

      {/* Section 2 (Middle): Track info & Controls container */}
      <div className="flex-shrink-0 px-4 py-6 md:py-8 flex flex-col items-center border-b border-border/50 bg-background z-20 shadow-sm">
        <div className="w-full max-w-2xl text-center mb-6">
          <h1 className="text-2xl md:text-4xl font-extrabold text-foreground break-words whitespace-normal leading-tight mb-2">
            {currentTrack.title || 'Unknown Title'}
          </h1>
          <p className="text-base md:text-xl text-muted-foreground break-words whitespace-normal leading-snug">
            {currentTrack.artist || 'Unknown Artist'}
          </p>
        </div>

        {/* Playback Controls */}
        <div className="w-full max-w-md flex flex-col gap-6">
          <div className="w-full">
            <input 
              type="range"
              min="0"
              max={duration || 100}
              value={currentTime || 0}
              onChange={(e) => {
                const newTime = parseFloat(e.target.value);
                seek(newTime);
                setCurrentTime(newTime);
              }}
              className="w-full h-2 md:h-3 bg-muted rounded-full appearance-none cursor-pointer accent-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              style={{
                background: `linear-gradient(to right, hsl(var(--primary)) ${(currentTime / (duration || 1)) * 100}%, hsl(var(--muted)) ${(currentTime / (duration || 1)) * 100}%)`
              }}
              aria-label="Seek track"
            />
            <div className="flex justify-between text-xs md:text-sm text-muted-foreground mt-2 font-medium tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 md:gap-8 w-full">
            <button 
              onClick={() => previous()}
              className="text-muted-foreground hover:text-foreground hover:bg-white/5 p-3 md:p-4 rounded-full transition-all active:scale-95 cursor-pointer"
              aria-label="Previous track"
            >
              <SkipBack className="w-8 h-8 md:w-10 md:h-10" />
            </button>
            
            <button 
              onClick={() => {
                isPlaying ? pause() : play();
              }}
              className="bg-primary text-primary-foreground w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 cursor-pointer"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-8 h-8 md:w-10 md:h-10" /> : <Play className="w-8 h-8 md:w-10 md:h-10 ml-1 md:ml-2" />}
            </button>
            
            <button 
              onClick={() => next()}
              className="text-muted-foreground hover:text-foreground hover:bg-white/5 p-3 md:p-4 rounded-full transition-all active:scale-95 cursor-pointer"
              aria-label="Next track"
            >
              <SkipForward className="w-8 h-8 md:w-10 md:h-10" />
            </button>
          </div>
        </div>
      </div>

      {/* Section 3 (Bottom): Lyrics panel */}
      <div className="flex-grow relative min-h-0 bg-background/50">
        <LyricsPanel lyrics={currentTrack?.lyrics} currentTime={currentTime} />
      </div>

      {isBuyModalOpen && (
        <BuyTrackModal
          isOpen={isBuyModalOpen}
          onClose={() => setIsBuyModalOpen(false)}
          track={currentTrack}
          trackDetails={trackDetails}
        />
      )}
    </div>
  );
};

export default FullPlayerOverlay;