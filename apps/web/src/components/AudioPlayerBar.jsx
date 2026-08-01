import React from 'react';
import { useAudioPlayer, useAudioPlayerActions } from '@/contexts/AudioPlayerContext.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

const AudioPlayerBar = () => {
  const { currentTrack, isPlaying, currentTime, duration } = useAudioPlayer();
  const { togglePlay, updateCurrentTime } = useAudioPlayerActions();
  const { t } = useLanguage();

  if (!currentTrack) return null;

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (e) => {
    const newTime = parseFloat(e.target.value);
    updateCurrentTime(newTime);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-xl border-t border-border/50 p-4 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-4 w-full md:w-1/3">
          {currentTrack.cover_art_url || currentTrack.artwork ? (
            <img 
              src={currentTrack.cover_art_url || currentTrack.artwork} 
              alt={currentTrack.title || t('audio_title')} 
              className="w-12 h-12 rounded-md object-cover shadow-sm"
            />
          ) : (
            <div className="w-12 h-12 rounded-md bg-muted flex items-center justify-center">
              <Volume2 className="w-6 h-6 text-muted-foreground" />
            </div>
          )}
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-foreground truncate">
              {currentTrack.title || t('audio_title')}
            </span>
            <span className="text-xs text-muted-foreground truncate">
              {currentTrack.artist || t('audio_text')}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center w-full md:w-1/3 gap-2">
          <div className="flex items-center gap-6">
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <SkipBack className="w-5 h-5" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 transition-transform shadow-md"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center gap-3 w-full max-w-md">
            <span className="text-xs text-muted-foreground w-10 text-right">{formatTime(currentTime)}</span>
            <input 
              type="range" 
              min="0" 
              max={duration || 100} 
              value={currentTime || 0} 
              onChange={handleProgressChange}
              className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
            />
            <span className="text-xs text-muted-foreground w-10">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-end w-1/3 gap-4">
          <Volume2 className="w-5 h-5 text-muted-foreground" />
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01"
            defaultValue="1"
            className="w-24 h-1.5 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
          />
        </div>

      </div>
    </div>
  );
};

export default AudioPlayerBar;