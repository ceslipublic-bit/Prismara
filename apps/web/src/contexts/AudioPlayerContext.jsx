import React, { createContext, useContext, useState, useEffect } from 'react';
import { logDebug } from '@/utils/debugLogger.js';
import pb from '@/lib/pocketbaseClient.js';

const AudioPlayerContext = createContext(null);

export const AudioPlayerProvider = ({ children }) => {
  const [currentTrack, setCurrentTrackState] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  // Added playlist and currentTrackIndex to support requested navigation logic
  const [playlist, setPlaylist] = useState([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  useEffect(() => {
    logDebug('LIFECYCLE', 'AudioPlayerProvider mounted synchronously');
    return () => {
      logDebug('LIFECYCLE', 'AudioPlayerProvider unmounted');
    };
  }, []);

  const setCurrentTrack = (track) => {
    try {
      logDebug('INFO', 'AudioPlayerContext: setCurrentTrack called', { trackId: track?.id, trackTitle: track?.title });
      if (!track) {
        logDebug('WARN', 'AudioPlayerContext: track is undefined or null');
        return;
      }
      setCurrentTrackState(track);
      setIsPlaying(true);
    } catch (e) {
      logDebug('ERROR', 'Failed to set current track', e.message);
    }
  };

  const togglePlay = () => {
    try {
      logDebug('INFO', 'AudioPlayerContext: togglePlay called', { newState: !isPlaying });
      setIsPlaying(!isPlaying);
    } catch (e) {
      logDebug('ERROR', 'Failed to toggle play state', e.message);
    }
  };

  const updateCurrentTime = (time) => {
    try {
      if (typeof time !== 'number') {
        logDebug('WARN', 'AudioPlayerContext: currentTime must be a number', { received: typeof time });
        return;
      }
      setCurrentTime(time);
    } catch (e) {
      logDebug('ERROR', 'Failed to update current time', e.message);
    }
  };

  const updateDuration = (dur) => {
    try {
      if (typeof dur !== 'number') {
        logDebug('WARN', 'AudioPlayerContext: duration must be a number', { received: typeof dur });
        return;
      }
      setDuration(dur);
    } catch (e) {
      logDebug('ERROR', 'Failed to update duration', e.message);
    }
  };

  const getNextTrack = async () => {
    if (!currentTrack) return;
    try {
      logDebug('INFO', 'Fetching next track');
      const res = await pb.collection('unified_music_library').getList(1, 1, {
        filter: `created < "${currentTrack.created}"`,
        sort: '-created',
        $autoCancel: false
      });
      
      if (res.items.length > 0) {
        setCurrentTrack(res.items[0]);
      } else {
        const wrapRes = await pb.collection('unified_music_library').getList(1, 1, {
          sort: '-created',
          $autoCancel: false
        });
        if (wrapRes.items.length > 0) {
          setCurrentTrack(wrapRes.items[0]);
        }
      }
    } catch (e) {
      logDebug('ERROR', 'Failed to fetch next track', e.message);
    }
  };

  const getPreviousTrack = async () => {
    if (!currentTrack) return;
    try {
      logDebug('INFO', 'Fetching previous track');
      const res = await pb.collection('unified_music_library').getList(1, 1, {
        filter: `created > "${currentTrack.created}"`,
        sort: '+created',
        $autoCancel: false
      });
      
      if (res.items.length > 0) {
        setCurrentTrack(res.items[0]);
      } else {
        const wrapRes = await pb.collection('unified_music_library').getList(1, 1, {
          sort: '+created',
          $autoCancel: false
        });
        if (wrapRes.items.length > 0) {
          setCurrentTrack(wrapRes.items[0]);
        }
      }
    } catch (e) {
      logDebug('ERROR', 'Failed to fetch previous track', e.message);
    }
  };

  const handlePreviousTrack = async () => {
    if (!playlist || playlist.length === 0) {
      console.error("Invalid state: empty playlist. Falling back to database fetch.");
      await getPreviousTrack();
      return;
    }
    if (!currentTrack) {
      console.error("Invalid state: undefined track");
      return;
    }
    
    setCurrentTrackIndex(prev => {
      const prevIndex = prev > 0 ? prev - 1 : playlist.length - 1;
      setCurrentTrackState(playlist[prevIndex]);
      setIsPlaying(true);
      return prevIndex;
    });
  };

  const handleNextTrack = async () => {
    if (!playlist || playlist.length === 0) {
      console.error("Invalid state: empty playlist. Falling back to database fetch.");
      await getNextTrack();
      return;
    }
    if (!currentTrack) {
      console.error("Invalid state: undefined track");
      return;
    }
    
    setCurrentTrackIndex(prev => {
      const nextIndex = prev < playlist.length - 1 ? prev + 1 : 0;
      setCurrentTrackState(playlist[nextIndex]);
      setIsPlaying(true);
      return nextIndex;
    });
  };

  return (
    <AudioPlayerContext.Provider
      value={{
        state: { currentTrack, isPlaying, currentTime, duration, playlist, currentTrackIndex },
        actions: { 
          setCurrentTrack, 
          togglePlay, 
          updateCurrentTime, 
          updateDuration,
          getNextTrack,
          getPreviousTrack,
          handlePreviousTrack,
          handleNextTrack,
          setPlaylist,
          setCurrentTrackIndex
        }
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
};

export const useAudioPlayer = () => {
  const context = useContext(AudioPlayerContext);
  if (!context) {
    logDebug('ERROR', 'useAudioPlayer used outside AudioPlayerProvider');
    throw new Error('useAudioPlayer must be used within an AudioPlayerProvider');
  }
  return context.state;
};

export const useAudioPlayerActions = () => {
  const context = useContext(AudioPlayerContext);
  if (!context) {
    logDebug('ERROR', 'useAudioPlayerActions used outside AudioPlayerProvider');
    throw new Error('useAudioPlayerActions must be used within an AudioPlayerProvider');
  }
  return context.actions;
};