import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAudioPlayer, useAudioPlayerActions } from '@/contexts/AudioPlayerContext.jsx';
import AudioElement from './AudioElement.jsx';
import PlayerBar from './PlayerBar.jsx';
import ExpandedPlayer from './ExpandedPlayer.jsx';
import UnifiedPaymentModal from './UnifiedPaymentModal.jsx';
import LyricsPanel from './LyricsPanel.jsx';
import pb from '@/lib/pocketbaseClient.js';
import ErrorBoundary from './ErrorBoundary.jsx';
import { logDebug } from '@/utils/debugLogger.js';

const PlayerRootInner = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentTrack, isPlaying, currentTime, duration } = useAudioPlayer();
  const { togglePlay, updateCurrentTime, updateDuration } = useAudioPlayerActions();
  
  const [showExpanded, setShowExpanded] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  
  // Track details & Modal States
  const [trackDetails, setTrackDetails] = useState(null);
  const [isUnifiedPaymentOpen, setIsUnifiedPaymentOpen] = useState(false);

  useEffect(() => {
    logDebug('lifecycle', 'PlayerRootInner mounted');
  }, []);

  // TASK 2: CRITICAL BUG FIX - Navigation & Body Scroll Lock
  // Force close any open player overlays and aggressively strip Radix UI's body scroll locks on route change
  useEffect(() => {
    setShowExpanded(false);
    setShowLyrics(false);
    setIsUnifiedPaymentOpen(false);

    document.body.style.pointerEvents = '';
    document.body.style.overflow = '';
    document.body.removeAttribute('data-scroll-locked');
  }, [location.pathname]);

  useEffect(() => {
    let isMounted = true;
    if (currentTrack?.id) {
      logDebug('fetch', 'PlayerRoot fetching track details', { trackId: currentTrack.id });
      pb.collection('unified_music_library').getOne(currentTrack.id, { $autoCancel: false })
        .then(res => {
          if (isMounted) {
            setTrackDetails(res);
            logDebug('fetch', 'PlayerRoot track details fetched successfully', { trackId: currentTrack.id });
          }
        })
        .catch(err => {
          logDebug('error', 'Error fetching track details for player', err.message);
          if (isMounted) setTrackDetails(null);
        });
    } else {
      setTrackDetails(null);
    }
    return () => { isMounted = false; };
  }, [currentTrack]);

  const getAudioSource = () => {
    if (!currentTrack) return '';
    try {
      // Prioritize proper file field, then fallback to required file_url text field, then legacy fields
      if (currentTrack.file) {
        // TASK 3: Fixed pb.files.getUrl to getURL
        return pb.files.getURL(currentTrack, currentTrack.file);
      }
      return currentTrack.file_url || currentTrack.audioUrl || currentTrack.streamUrl || '';
    } catch (err) {
      logDebug('error', 'Failed to construct audio source URL', err.message);
      return '';
    }
  };

  const handleSeek = (time) => {
    updateCurrentTime(time);
    const audioEl = document.getElementById('global-audio-element');
    if (audioEl) {
      audioEl.currentTime = time;
    }
  };

  const handleEnded = () => {
    if (isPlaying) {
      togglePlay();
    }
  };

  return (
    <>
      <AudioElement
        src={getAudioSource()}
        isPlaying={isPlaying}
        currentTime={currentTime}
        onTimeUpdate={updateCurrentTime}
        onDurationChange={updateDuration}
        onEnded={handleEnded}
      />
      
      <PlayerBar
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        onPlayPause={togglePlay}
        onSeek={handleSeek}
        onLyricsToggle={() => setShowLyrics(true)}
        onExpand={() => setShowExpanded(true)}
        showLyrics={showLyrics}
        trackDetails={trackDetails}
        onOpenUnifiedPayment={() => setIsUnifiedPaymentOpen(true)}
      />
      
      <ExpandedPlayer
        showExpanded={showExpanded}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        onPlayPause={togglePlay}
        onSeek={handleSeek}
        onClose={() => setShowExpanded(false)}
        onOpenUnifiedPayment={() => setIsUnifiedPaymentOpen(true)}
      />

      <LyricsPanel
        isOpen={showLyrics}
        onClose={() => setShowLyrics(false)}
        currentTrack={currentTrack}
        currentTime={currentTime}
      />

      <UnifiedPaymentModal 
        isOpen={isUnifiedPaymentOpen} 
        onClose={() => setIsUnifiedPaymentOpen(false)} 
        track={currentTrack}
      />
    </>
  );
};

export default function PlayerRoot() {
  return (
    <ErrorBoundary name="PlayerRoot">
      <PlayerRootInner />
    </ErrorBoundary>
  );
}