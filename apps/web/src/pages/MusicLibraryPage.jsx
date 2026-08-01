import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Library, AlertCircle, RefreshCw } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import pb from '@/lib/pocketbaseClient';
import TrackCard from '@/components/TrackCard.jsx';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';

const MusicLibraryPage = () => {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { setQueue } = useAudioPlayer();

  const fetchLibrary = async () => {
    setLoading(true);
    setError(null);
    console.log('Fetching tracks from unified_music_library for Library Page...');
    
    try {
      const records = await pb.collection('unified_music_library').getFullList({
        $autoCancel: false,
        sort: '-created'
      });
      
      console.log(`Fetched ${records.length} tracks from database for Library`);
      setTracks(records);
      setQueue(records);
    } catch (err) {
      console.error('Failed to fetch library tracks:', err);
      setError("Unable to connect to the database. Please verify the connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLibrary();
  }, [setQueue]);

  return (
    <>
      <Helmet>
        <title>Prismara | My Library</title>
        <meta name="description" content="Your personal collection of Prismara audio tracks." />
      </Helmet>

      <section className="relative pt-32 pb-16 border-b border-white/5 bg-background overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5 blend-screen bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1614149162883-504ce4d1ed92')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/90 to-background" />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-4 text-foreground flex items-center gap-4">
              <Library className="w-10 h-10 text-accent" />
              My Library
            </h1>
            <p className="text-muted-foreground font-light text-lg">
              Your synchronized collection of database tracks.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 relative bg-background w-full min-h-[50vh]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-32">
          
          {loading ? (
            <div className="space-y-6">
              <Skeleton className="h-8 w-48 bg-secondary/50 mb-8 rounded-md" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex flex-col gap-4 p-4 rounded-2xl border border-white/5 bg-secondary/10">
                    <Skeleton className="w-full aspect-square rounded-xl bg-secondary/50 shrink-0" />
                    <div className="space-y-3">
                      <Skeleton className="h-6 w-3/4 bg-secondary/50" />
                      <Skeleton className="h-4 w-1/2 bg-secondary/50" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : error ? (
            <div className="py-24 text-center border border-destructive/20 bg-destructive/5 rounded-3xl max-w-2xl mx-auto">
              <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
              <h3 className="text-xl font-display font-bold text-foreground mb-2">Connection Failed</h3>
              <p className="text-muted-foreground mb-6">{error}</p>
              <Button onClick={fetchLibrary} variant="outline" className="border-white/20 rounded-full px-8 hover:bg-white/5">
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </div>
          ) : tracks.length === 0 ? (
            <div className="py-32 text-center border border-white/5 rounded-3xl glass-panel max-w-2xl mx-auto">
              <Library className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
              <h3 className="text-2xl font-display font-bold text-foreground mb-4 uppercase tracking-widest">Library Empty</h3>
              <p className="text-muted-foreground">No tracks found in your collection.</p>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-2xl font-display font-bold uppercase tracking-tight text-foreground">
                  Saved Tracks
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                <span className="text-sm font-display tracking-widest text-muted-foreground uppercase whitespace-nowrap">
                  {tracks.length} {tracks.length === 1 ? 'Track' : 'Tracks'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                {tracks.map((track) => (
                  <TrackCard key={track.id} track={track} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default MusicLibraryPage;