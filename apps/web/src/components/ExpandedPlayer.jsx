import React, { useState, useEffect } from 'react';
import { X, Play, Pause, Mic2, SkipBack, SkipForward } from 'lucide-react';
import LyricsDisplay from '@/components/LyricsDisplay.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { useLyrics } from '@/hooks/useLyrics.js';
import { useAudioPlayerActions } from '@/contexts/AudioPlayerContext.jsx';
import AlbumArtworkOverlay from '@/components/AlbumArtworkOverlay.jsx';
import SupportModal from '@/components/SupportModal.jsx';

const ExpandedPlayer = ({ 
  showExpanded, 
  currentTrack, 
  isPlaying, 
  currentTime, 
  duration, 
  onPlayPause, 
  onSeek, 
  onClose
}) => {
  const { lyrics, isLoading, error } = useLyrics(showExpanded ? currentTrack?.id : null);
  const { handlePreviousTrack, handleNextTrack } = useAudioPlayerActions();
  const [trackDetails, setTrackDetails] = useState(null);
  const [showLyricsPanel, setShowLyricsPanel] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (currentTrack?.id && showExpanded) {
      pb.collection('unified_music_library').getOne(currentTrack.id, { $autoCancel: false })
        .then(res => {
          if (isMounted) setTrackDetails(res);
        })
        .catch(err => {
          console.error('Error fetching track details for expanded player:', err);
          if (isMounted) setTrackDetails(null);
        });
    }
    return () => { isMounted = false; };
  }, [currentTrack, showExpanded]);

  // CRITICAL FIX: Body scroll management, pointer events, and Escape key listener
  useEffect(() => {
    const handleEscape = (e) => {
      // Close only if SupportModal is not open (let SupportModal handle its own Escape)
      if (e.key === 'Escape' && showExpanded && !isSupportModalOpen) {
        onClose();
      }
    };

    if (showExpanded) {
      document.body.style.overflow = 'hidden';
      document.body.style.pointerEvents = 'none'; // Lock background interaction
      window.addEventListener('keydown', handleEscape);
    } else {
      document.body.style.overflow = '';
      document.body.style.pointerEvents = '';
    }

    return () => {
      // Guaranteed cleanup to prevent stuck pages
      document.body.style.overflow = '';
      document.body.style.pointerEvents = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [showExpanded, onClose, isSupportModalOpen]);

  if (!showExpanded || !currentTrack) return null;

  const artworkUrl = currentTrack.artwork ? pb.files.getURL(currentTrack, currentTrack.artwork) : null;

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Backdrop click handler
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-3xl flex flex-col animate-in fade-in duration-300 pointer-events-auto"
      onClick={handleBackdropClick}
    >
      {/* Header Actions */}
      <div className="absolute top-6 right-6 flex items-center gap-4 z-10 pointer-events-auto">
        <button 
          onClick={() => setShowLyricsPanel(!showLyricsPanel)} 
          className={`p-3 rounded-full transition-colors flex items-center gap-2 lg:hidden ${showLyricsPanel ? 'bg-primary text-primary-foreground' : 'bg-secondary/50 text-secondary-foreground hover:bg-secondary'}`}
          aria-label="Toggle Lyrics"
        >
          <Mic2 className="w-5 h-5" />
        </button>
        {/* Visible X Close Button */}
        <button 
          onClick={onClose} 
          className="p-3 bg-secondary/50 text-secondary-foreground rounded-full hover:bg-secondary hover:text-foreground transition-colors shadow-sm"
          aria-label="Close expanded player"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div 
        className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 p-6 lg:p-24 max-w-[120rem] mx-auto w-full h-full overflow-hidden pointer-events-auto"
        onClick={handleBackdropClick}
      >
        {/* Left: Artwork & Controls */}
        <div 
          className={`flex-1 flex flex-col items-center justify-center w-full max-w-xl transition-all duration-500 ${showLyricsPanel ? 'hidden lg:flex' : 'flex'}`}
          onClick={handleBackdropClick}
        >
          {/* Album Cover with Overlay */}
          <div className="w-64 h-64 md:w-96 md:h-96 lg:w-[32rem] lg:h-[32rem] bg-muted rounded-2xl overflow-hidden mb-8 shadow-2xl ring-1 ring-white/10 relative group">
            {artworkUrl ? (
              <img src={artworkUrl} alt={currentTrack.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary/30">
                <Mic2 className="w-24 h-24 opacity-20" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            
            {/* Support Overlay */}
            <div className="pointer-events-auto w-full h-full absolute inset-0">
              <AlbumArtworkOverlay 
                onHeartClick={(e) => {
                  if (e) e.stopPropagation();
                  setIsSupportModalOpen(true);
                }}
                onClick={(e) => {
                  if (e) e.stopPropagation();
                  setIsSupportModalOpen(true);
                }}
              />
            </div>
          </div>

          {/* Track Info */}
          <div className="w-full text-center mb-8 pointer-events-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 text-foreground tracking-tight text-balance">
              {currentTrack.title}
            </h2>
            <p className="text-xl lg:text-2xl text-muted-foreground font-medium">
              {currentTrack.artist || 'Unknown Artist'}
            </p>
          </div>

          {/* Controls */}
          <div className="w-full flex flex-col items-center gap-6 pointer-events-auto">
            <div className="w-full flex items-center gap-4 text-sm font-medium text-muted-foreground">
              <span className="w-12 text-right">{formatTime(currentTime)}</span>
              <input 
                type="range" 
                min="0" 
                max={duration || 100} 
                value={currentTime || 0} 
                onChange={(e) => onSeek(parseFloat(e.target.value))} 
                className="flex-1 h-2 accent-primary bg-secondary rounded-full appearance-none cursor-pointer hover:h-3 transition-all" 
              />
              <span className="w-12 text-left">{formatTime(duration)}</span>
            </div>
            
            <div className="flex items-center gap-3 sm:gap-6">
              <button 
                onClick={handlePreviousTrack}
                className="p-3 sm:p-4 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors shrink-0"
                aria-label="Previous track"
              >
                <SkipBack className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>

              <button 
                onClick={onPlayPause} 
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 shrink-0"
              >
                {isPlaying ? <Pause className="w-8 h-8 sm:w-10 sm:h-10" /> : <Play className="w-8 h-8 sm:w-10 sm:h-10 ml-1 sm:ml-2" />}
              </button>

              <button 
                onClick={handleNextTrack}
                className="p-3 sm:p-4 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors shrink-0"
                aria-label="Next track"
              >
                <SkipForward className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>

              <button 
                onClick={() => setShowLyricsPanel(!showLyricsPanel)} 
                className={`p-3 sm:p-4 rounded-full transition-colors hidden lg:flex ${showLyricsPanel ? 'bg-primary/20 text-primary' : 'bg-secondary/50 text-secondary-foreground hover:bg-secondary'}`}
                aria-label="Toggle Lyrics"
              >
                <Mic2 className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Lyrics Panel */}
        <div className={`flex-1 w-full h-full max-h-[70vh] lg:max-h-full bg-card/30 rounded-3xl border border-border/50 p-6 lg:p-10 backdrop-blur-sm flex flex-col pointer-events-auto ${showLyricsPanel ? 'flex' : 'hidden lg:flex'}`}>
          <div className="flex items-center justify-between mb-6 shrink-0">
            <h3 className="text-2xl font-serif font-bold flex items-center gap-3 text-foreground/80">
              <Mic2 className="w-6 h-6 text-primary" /> Lyrics
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-4">
            {isLoading ? (
              <div className="flex items-center justify-center h-full text-muted-foreground font-medium animate-pulse">
                Loading lyrics...
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-full text-destructive font-medium">
                Error loading lyrics
              </div>
            ) : lyrics && lyrics.length > 0 ? (
              <LyricsDisplay lyrics={lyrics} currentTime={currentTime} />
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground font-medium italic">
                No lyrics available for this track.
              </div>
            )}
          </div>
        </div>
      </div>

      <SupportModal 
        isOpen={isSupportModalOpen} 
        onClose={() => setIsSupportModalOpen(false)} 
        track={currentTrack} 
      />
    </div>
  );
};

export default ExpandedPlayer;