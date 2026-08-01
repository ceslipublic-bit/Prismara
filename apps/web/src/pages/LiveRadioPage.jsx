import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import pb from '@/lib/pocketbaseClient';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';
import { format } from 'date-fns';

const LiveRadioPage = () => {
  const [activeStreams, setActiveStreams] = useState([]);
  const [scheduledStreams, setScheduledStreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const { playTrack, currentTrack, isPlaying } = useAudioPlayer();

  useEffect(() => {
    const fetchStreams = async () => {
      try {
        // Fetching from music_library where tier is Live-Session
        const records = await pb.collection('music_library').getFullList({ 
          filter: 'tier = "Live-Session"', 
          sort: '-created', 
          $autoCancel: false 
        });
        
        // For demonstration, we treat all fetched live sessions as active
        // In a real scenario, you might add an isActive field to music_library or use a separate collection for scheduling
        setActiveStreams(records);
        setScheduledStreams([]);
      } finally {
        setLoading(false);
      }
    };
    fetchStreams();
  }, []);

  const getArtworkUrl = (track) => {
    if (track.artwork) return pb.files.getUrl(track, track.artwork);
    if (track.cover_art_url) return track.cover_art_url;
    return null;
  };

  const handleStreamPlay = (stream) => {
    playTrack({ ...stream, id: stream.id, title: stream.title, artist: 'Live Transmission', url: getArtworkUrl(stream) || pb.files.getUrl(stream, stream.file) });
  };

  return (
    <>
      <Helmet>
        <title>Live Transmissions - Prismara</title>
        <meta name="description" content="Tune into live audio broadcasts on Prismara" />
      </Helmet>

      <div className="min-h-screen relative bg-background pb-32">
        <div className="absolute inset-0 pointer-events-none opacity-30 blend-screen mix-blend-color-dodge">
          <img src="https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/3ecd290cfec417fc2c872e6aadc65947.jpg" alt="" className="w-full h-full object-cover object-bottom" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 relative z-10">
          <div className="mb-24 text-center">
            <h1 className="text-fluid-hero font-display font-bold uppercase tracking-tighter mb-4 mix-blend-difference">Live <br/>Transmission</h1>
            <p className="text-xl text-accent font-light tracking-widest uppercase">Real-time sonic broadcasts</p>
          </div>

          <section className="mb-24">
            <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-4">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <h2 className="text-xl font-display font-bold uppercase tracking-widest text-foreground">Active Frequencies</h2>
            </div>
            
            {loading ? (
              <Skeleton className="h-64 w-full bg-secondary/30 rounded-none" />
            ) : activeStreams.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {activeStreams.map((stream) => {
                  const artworkUrl = getArtworkUrl(stream);
                  return (
                    <div key={stream.id} className="glass-panel p-8 border border-accent/20 flex flex-col justify-between min-h-[300px] hover:border-accent transition-colors relative overflow-hidden group">
                      {artworkUrl && (
                        <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none">
                          <img src={artworkUrl} alt="" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                        </div>
                      )}
                      <div className="relative z-10">
                        <h3 className="text-4xl font-display font-bold uppercase tracking-tight text-foreground mb-4 leading-none">{stream.title}</h3>
                        <p className="text-muted-foreground font-light leading-relaxed">{stream.description}</p>
                      </div>
                      <div className="mt-8 relative z-10">
                        <Button onClick={() => handleStreamPlay(stream)} className="rounded-none bg-accent hover:bg-white text-accent-foreground font-display uppercase tracking-widest px-8 h-12">
                          {currentTrack?.id === stream.id && isPlaying ? 'Transmitting...' : 'Initiate Connection'} <Play className="w-4 h-4 ml-3" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="glass-panel p-16 text-center border-white/5">
                <p className="font-display uppercase tracking-widest text-muted-foreground">All frequencies are currently silent.</p>
              </div>
            )}
          </section>

          <section>
            <h2 className="text-xl font-display font-bold uppercase tracking-widest text-foreground mb-10 border-b border-white/10 pb-4">Scheduled Events</h2>
            {loading ? (
              <div className="space-y-4"><Skeleton className="h-24 w-full bg-secondary/30 rounded-none" /></div>
            ) : scheduledStreams.length > 0 ? (
              <div className="space-y-4">
                {scheduledStreams.map((stream) => (
                  <div key={stream.id} className="glass-panel p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-white/5 hover:bg-white/5 transition-colors">
                    <div>
                      <h3 className="text-2xl font-display font-bold uppercase tracking-tight text-foreground mb-2">{stream.title}</h3>
                      <p className="text-sm text-muted-foreground font-light">{stream.description}</p>
                    </div>
                    {stream.scheduledStart && (
                      <div className="text-right">
                        <p className="text-accent font-display font-bold uppercase tracking-widest text-sm tabular-nums">
                          {format(new Date(stream.scheduledStart), 'dd.MM.yyyy')}
                        </p>
                        <p className="text-muted-foreground font-display text-xs tracking-widest tabular-nums mt-1">
                          {format(new Date(stream.scheduledStart), 'HH:mm')}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-panel p-16 text-center border-white/5">
                <p className="font-display uppercase tracking-widest text-muted-foreground text-sm">No future transmissions scheduled.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
};

export default LiveRadioPage;