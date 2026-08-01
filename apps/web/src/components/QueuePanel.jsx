import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronUp, ChevronDown, Music, Trash2, MoreVertical } from 'lucide-react';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';
import { useResponsive } from '@/hooks/useResponsive.js';
import { useLongPress } from '@/hooks/useTouchGestures.js';
import pb from '@/lib/pocketbaseClient.js';

const QueuePanel = ({ onClose }) => {
  const { 
    queue, 
    currentQueueIndex, 
    playTrack, 
    removeFromQueue, 
    reorderQueue,
    clearQueue 
  } = useAudioPlayer();
  
  const { isMobile, isTablet } = useResponsive();
  const activePressRef = useRef(null);

  const longPressHandlers = useLongPress(() => {
    if (activePressRef.current !== null && isMobile) {
      removeFromQueue(activePressRef.current);
      activePressRef.current = null;
    }
  });

  const panelVariants = {
    mobile: {
      initial: { opacity: 0, y: '100%' },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: '100%' },
      className: "fixed inset-x-0 bottom-0 top-20 z-[90] flex flex-col bg-background/95 backdrop-blur-xl border-t border-border/50 rounded-t-3xl overflow-hidden"
    },
    desktop: {
      initial: { opacity: 0, x: -20, scale: 0.95 },
      animate: { opacity: 1, x: 0, scale: 1 },
      exit: { opacity: 0, x: -20, scale: 0.95 },
      className: "fixed left-4 bottom-28 top-24 w-[420px] z-[90] flex flex-col glass-panel border border-border/50 shadow-2xl rounded-2xl overflow-hidden"
    }
  };

  const variant = isMobile ? panelVariants.mobile : panelVariants.desktop;

  return (
    <motion.div
      initial={variant.initial}
      animate={variant.animate}
      exit={variant.exit}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className={variant.className}
      role="complementary"
      aria-label="Queue Panel"
    >
      {isMobile && (
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-12 h-1.5 bg-muted rounded-full" />
        </div>
      )}
      
      <div className="flex items-center justify-between p-5 border-b border-border/50 shrink-0 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
            <Music className="w-5 h-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-serif text-sm text-foreground">Play Queue</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
              {queue.length > 0 ? `Now playing: Track ${currentQueueIndex + 1} of ${queue.length}` : 'Empty Queue'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {queue.length > 1 && (
            <button 
              onClick={clearQueue}
              className="text-muted-foreground hover:text-destructive rounded-full w-10 h-10 flex items-center justify-center shrink-0 bg-white/5 hover:bg-white/10 transition-colors touch-target"
              title="Clear Queue"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
          <button 
            onClick={onClose} 
            aria-label="Close Queue"
            className="text-muted-foreground hover:text-foreground rounded-full w-10 h-10 flex items-center justify-center shrink-0 bg-white/5 hover:bg-white/10 transition-colors touch-target"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {queue.length > 0 ? (
          queue.map((track, index) => {
            const isCurrent = index === currentQueueIndex;
            const artworkUrl = track.artwork 
              ? pb.files.getUrl(track, track.artwork, {thumb: '100x100'}) 
              : track.cover_art_url;

            return (
              <motion.div
                key={`${track.id}-${index}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onMouseDown={(e) => {
                  activePressRef.current = index;
                  longPressHandlers.onMouseDown(e);
                }}
                onMouseUp={longPressHandlers.onMouseUp}
                onMouseLeave={longPressHandlers.onMouseLeave}
                onTouchStart={(e) => {
                  activePressRef.current = index;
                  longPressHandlers.onTouchStart(e);
                }}
                onTouchEnd={longPressHandlers.onTouchEnd}
                className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                  isCurrent 
                    ? 'queue-item-active bg-primary/5' 
                    : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                {!isMobile && (
                  <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button 
                      onClick={(e) => { e.stopPropagation(); reorderQueue(index, index - 1); }}
                      disabled={index === 0}
                      className="text-muted-foreground hover:text-primary disabled:opacity-30 disabled:hover:text-muted-foreground p-1"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); reorderQueue(index, index + 1); }}
                      disabled={index === queue.length - 1}
                      className="text-muted-foreground hover:text-primary disabled:opacity-30 disabled:hover:text-muted-foreground p-1"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div 
                  className="flex-1 flex items-center gap-4 min-w-0 cursor-pointer"
                  onClick={() => playTrack(index)}
                >
                  <div className="w-12 h-12 rounded overflow-hidden bg-card shrink-0 relative">
                    {artworkUrl ? (
                      <img src={artworkUrl} alt={track.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-[10px]">No Art</div>
                    )}
                    {isCurrent && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate font-serif text-base ${isCurrent ? 'text-primary font-medium' : 'text-foreground'}`}>
                      {track.title}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">{track.artist || 'Unknown Artist'}</p>
                  </div>
                </div>

                {isMobile ? (
                  <button className="p-3 text-muted-foreground touch-target">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                ) : (
                  <button 
                    onClick={(e) => { e.stopPropagation(); removeFromQueue(index); }}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive p-3 transition-all shrink-0 touch-target"
                    aria-label="Remove from queue"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </motion.div>
            );
          })
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
            <Music className="w-12 h-12 mb-6 text-muted-foreground" aria-hidden="true" />
            <p className="font-serif text-lg text-muted-foreground italic">
              Your queue is empty.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default QueuePanel;