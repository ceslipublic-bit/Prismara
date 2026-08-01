import React from 'react';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';
import { Play, Pause, Music, Disc3 } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';
import { Skeleton } from '@/components/ui/skeleton.jsx';

const TrackList = () => {
  const { tracks, currentTrack, isPlaying, playTrack, togglePlay, isLoading } = useAudioPlayer();

  if (isLoading) {
    return (
      <div className="w-full space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border border-border rounded-xl bg-card">
            <Skeleton className="w-12 h-12 rounded bg-muted" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-1/3 bg-muted" />
              <Skeleton className="h-4 w-1/4 bg-muted" />
            </div>
            <Skeleton className="h-8 w-20 bg-muted rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (!tracks || tracks.length === 0) {
    return null; 
  }

  return (
    <div className="w-full mt-12">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-serif text-foreground tracking-tight flex items-center gap-2">
          <Disc3 className="w-6 h-6 text-primary" />
          Library Archive
        </h3>
        <span className="text-sm font-medium text-muted-foreground bg-secondary/10 px-3 py-1 rounded-full border border-border">
          {tracks.length} Items
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {tracks.map((track, idx) => {
          const isThisTrack = currentTrack?.id === track.id;
          const artUrl = track.artwork ? pb.files.getUrl(track, track.artwork, { thumb: '100x100' }) : track.cover_art_url;
          
          return (
            <div 
              key={track.id}
              onClick={() => isThisTrack ? togglePlay() : playTrack(idx)}
              className={`group flex items-center gap-4 p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                isThisTrack 
                  ? 'bg-secondary/10 border-primary/50 shadow-[0_0_15px_rgba(212,175,55,0.1)]' 
                  : 'bg-card border-border hover:border-primary/30 hover:bg-secondary/5 hover:-translate-y-1'
              }`}
            >
              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0 shadow-inner">
                {artUrl ? (
                  <img src={artUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><Music className="w-6 h-6 text-muted-foreground" /></div>
                )}
                
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                  isThisTrack ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}>
                  {isThisTrack && isPlaying ? (
                     <Pause className="w-6 h-6 text-primary fill-current drop-shadow-md" />
                  ) : (
                     <Play className="w-6 h-6 text-white fill-current drop-shadow-md ml-1" />
                  )}
                </div>
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <h4 className={`text-base font-serif truncate transition-colors ${
                  isThisTrack ? 'text-primary' : 'text-foreground group-hover:text-primary/80'
                }`}>
                  {track.title}
                </h4>
                <p className="text-sm text-muted-foreground truncate font-medium">
                  {track.artist}
                </p>
                
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  {track.tier && (
                    <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                      {track.tier}
                    </span>
                  )}
                  {track.rubric_category && track.rubric_category !== 'None' && (
                    <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border">
                      {track.rubric_category}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackList;