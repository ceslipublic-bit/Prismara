import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import LyricsDisplay from '@/components/LyricsDisplay.jsx';
import { useLyrics } from '@/hooks/useLyrics.js';
import { Mic2 } from 'lucide-react';

const LyricsPanel = ({ isOpen, onClose, currentTrack, currentTime }) => {
  const { lyrics, isLoading, error } = useLyrics(isOpen ? currentTrack?.id : null);

  if (!currentTrack) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] flex flex-col overflow-hidden bg-card/95 backdrop-blur-xl border-border/50 shadow-2xl">
        <DialogHeader className="shrink-0 border-b border-border/50 pb-4">
          <DialogTitle className="flex items-center gap-2 text-2xl font-serif">
            <Mic2 className="w-6 h-6 text-primary" />
            Lyrics
          </DialogTitle>
          <DialogDescription className="text-base">
            {currentTrack.title} <span className="opacity-50 mx-2">•</span> {currentTrack.artist || 'Unknown Artist'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 md:p-6 relative">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 text-muted-foreground space-y-4">
              <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
              <p className="font-medium">Loading lyrics...</p>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-64 text-destructive font-medium bg-destructive/5 rounded-xl border border-destructive/20">
              Error loading lyrics. They might not be available for this track.
            </div>
          ) : lyrics && lyrics.length > 0 ? (
            <LyricsDisplay lyrics={lyrics} currentTime={currentTime} />
          ) : (
            <div className="flex items-center justify-center h-64 text-muted-foreground font-medium italic">
              No lyrics found for this track.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LyricsPanel;