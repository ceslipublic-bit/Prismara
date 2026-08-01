import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import pb from '@/lib/pocketbaseClient.js';
import TrackCard, { TrackCardSkeleton } from '@/components/TrackCard.jsx';
import SEOHead from '@/components/SEOHead.jsx';
import { AlertCircle, RefreshCw, Radio } from 'lucide-react';
import ErrorBoundary from '@/components/ErrorBoundary.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const RadioPage = () => {
  const { language } = useLanguage();
  const [tracks, setTracks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTracks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // FIX: Changed getList(1, 12) to getFullList() to prevent 12-track truncation 
      // on the Archive/Radio page.
      const res = await pb.collection('unified_music_library').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setTracks(res);
    } catch (err) {
      console.error("Failed to fetch radio tracks:", err);
      setError("Unable to load tracks. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTracks();
  }, []);

  return (
    <ErrorBoundary name="RadioPage">
      <div className="min-h-screen bg-background flex flex-col w-full selection:bg-primary/20 selection:text-primary-foreground">
        <SEOHead 
          title="Archive / Radio | Prismara"
          description="The complete musical archive."
        />
        <Helmet>
          <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} />
        </Helmet>

        <section className="py-24 relative bg-background border-b border-border/40">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <div className="inline-flex items-center justify-center p-3 bg-primary/5 rounded-full mb-6 text-primary">
                <Radio className="w-6 h-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                Archive & Radio
              </h1>
              <p className="text-muted-foreground text-lg font-light text-balance leading-relaxed">
                Explore the complete collection of sounds, memories, and musical experiences.
              </p>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {[...Array(12)].map((_, i) => <TrackCardSkeleton key={i} />)}
              </div>
            ) : error ? (
              <div className="py-20 text-center border border-destructive/20 rounded-2xl bg-destructive/5 flex flex-col items-center justify-center space-y-4">
                <AlertCircle className="w-10 h-10 text-destructive" />
                <p className="text-muted-foreground max-w-md">{error}</p>
                <button 
                  onClick={fetchTracks} 
                  className="mt-4 px-6 py-3 bg-background border border-border rounded-full text-sm hover:bg-muted transition-colors flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> Retry
                </button>
              </div>
            ) : tracks.length === 0 ? (
              <div className="py-32 text-center border border-border/40 rounded-2xl bg-muted/30">
                <p className="text-muted-foreground font-serif text-xl italic">
                  The archive is currently empty.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                {tracks.map((track, i) => (
                  <motion.div 
                    key={track.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
                  >
                    <TrackCard track={track} layout="grid" />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </ErrorBoundary>
  );
};

export default RadioPage;