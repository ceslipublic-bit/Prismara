import React, { useEffect } from 'react';
import { Play, AlertCircle } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';
import { useAudioPlayerActions } from '@/contexts/AudioPlayerContext.jsx';
import { Skeleton } from '@/components/ui/skeleton';
import ErrorBoundary from './ErrorBoundary.jsx';
import { logDebug } from '@/utils/debugLogger.js';

export const TrackCardSkeleton = ({ layout = 'grid' }) => {
  if (layout === 'list') {
    return (
      <div className="flex items-center gap-6 p-4 rounded-xl bg-card/50 border border-border/50 animate-pulse">
        <Skeleton className="w-20 h-20 rounded-lg shrink-0" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-1/4" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4 animate-pulse">
      <Skeleton className="aspect-square rounded-2xl" />
      <div className="space-y-2 px-1">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
};

const TrackCardInner = ({ track }) => {
  const { setCurrentTrack } = useAudioPlayerActions();
  
  useEffect(() => {
    logDebug('LIFECYCLE', `TrackCard mounted: ${track?.title || 'Unknown'}`);
    return () => {
      logDebug('LIFECYCLE', `TrackCard unmounted: ${track?.title || 'Unknown'}`);
    };
  }, [track?.title]);

  if (!track) {
    return (
      <div className="flex flex-col gap-3 p-4 border border-destructive/20 bg-destructive/5 rounded-xl items-center justify-center text-center aspect-square">
        <AlertCircle className="w-8 h-8 text-destructive mb-2" />
        <p className="text-sm text-destructive font-medium">Track data missing</p>
      </div>
    );
  }

  // TASK 3: Fixed pb.files.getUrl to getURL
  const artworkUrl = track.artwork ? pb.files.getURL(track, track.artwork) : null;

  const handleClick = () => {
    try {
      logDebug('INFO', 'TrackCard clicked', { trackId: track.id, trackTitle: track.title, fileUrl: track.file_url });
      setCurrentTrack(track);
    } catch (error) {
      logDebug('ERROR', 'Failed to play track from card', error.message);
    }
  };

  return (
    <div className="group flex flex-col gap-3">
      <div 
        onClick={handleClick}
        className="aspect-square rounded-xl bg-muted overflow-hidden shadow-sm group-hover:shadow-md transition-shadow relative cursor-pointer"
      >
        {artworkUrl ? (
          <img src={artworkUrl} alt={track.title || 'Track artwork'} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary/50">No Art</div>
        )}
        
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none z-10">
          <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform pointer-events-auto">
            <Play className="w-6 h-6 ml-1" />
          </div>
        </div>
      </div>
      
      <div className="px-1">
        <h3 className="font-medium text-foreground truncate cursor-pointer hover:text-primary transition-colors" onClick={handleClick}>
          {track.title || 'Untitled'}
        </h3>
        <p className="text-sm text-muted-foreground truncate">{track.artist || 'Unknown Artist'}</p>
      </div>
      {/* TASK 1: Support/Heart button completely removed from card layout */}
    </div>
  );
};

const TrackCard = ({ track }) => {
  return (
    <ErrorBoundary name={`TrackCard (${track?.title || 'Unknown'})`}>
      <TrackCardInner track={track} />
    </ErrorBoundary>
  );
};

export default TrackCard;