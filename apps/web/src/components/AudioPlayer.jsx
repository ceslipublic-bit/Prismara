import React, { useRef, useEffect } from 'react';
import { useAudioPlayer, useAudioPlayerActions } from '@/contexts/AudioPlayerContext.jsx';
import pb from '@/lib/pocketbaseClient.js';

const AudioPlayer = ({ children }) => {
  const { currentTrack, isPlaying, currentTime } = useAudioPlayer();
  const { setCurrentTrack, togglePlay, updateCurrentTime, updateDuration } = useAudioPlayerActions();
  
  const audioRef = useRef(null);

  // Handle track changes and play/pause
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      const url = currentTrack.file ? pb.files.getUrl(currentTrack, currentTrack.file) : (currentTrack.audioUrl || currentTrack.streamUrl || currentTrack.url);
      
      if (audioRef.current.src !== url) {
        audioRef.current.src = url;
        if (isPlaying) {
          audioRef.current.play().catch(err => console.error("Playback failed:", err));
        }
      } else {
        if (isPlaying && audioRef.current.paused) {
          audioRef.current.play().catch(err => console.error("Playback failed:", err));
        } else if (!isPlaying && !audioRef.current.paused) {
          audioRef.current.pause();
        }
      }
    }
  }, [currentTrack, isPlaying]);

  // Handle seeking from external controls
  useEffect(() => {
    if (audioRef.current && Math.abs(audioRef.current.currentTime - currentTime) > 1) {
      audioRef.current.currentTime = currentTime;
    }
  }, [currentTime]);

  // Fetch full track details to ensure lyrics are loaded
  useEffect(() => {
    if (currentTrack && currentTrack.id && !currentTrack.lyrics && !currentTrack._fullFetched) {
      pb.collection('unified_music_library').getOne(currentTrack.id, { $autoCancel: false })
        .then(fullTrack => {
          setCurrentTrack({ ...currentTrack, ...fullTrack, _fullFetched: true });
          console.log('Fetched full track details including lyrics');
        })
        .catch(err => console.error("Failed to fetch full track details:", err));
    }
  }, [currentTrack, setCurrentTrack]);

  // Handle audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => updateCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => updateDuration(audio.duration);
    const onEnded = () => {
      // Context togglePlay flips the state. If it was playing, it becomes paused.
      togglePlay();
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, []); // Empty deps to avoid re-binding on every render

  return (
    <>
      <audio ref={audioRef} crossOrigin="anonymous" className="hidden" />
      {children}
    </>
  );
};

export default AudioPlayer;