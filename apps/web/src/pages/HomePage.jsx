import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import pb from '@/lib/pocketbaseClient.js';
import TrackCard, { TrackCardSkeleton } from '@/components/TrackCard.jsx';
import SEOHead from '@/components/SEOHead.jsx';
import { Play, AlertCircle, RefreshCw, Leaf, Sparkles, Heart, Info } from 'lucide-react';
import ErrorBoundary from '@/components/ErrorBoundary.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import ResonanceNetwork from '@/components/ResonanceNetwork.jsx';
import { getMusicRecordingSchema, getMusicAlbumSchemas } from '@/lib/structuredData.js';
import { useEditorialContent } from '@/hooks/useEditorialContent.js';
import { useKnowledgeExperience } from '@/hooks/useKnowledgeExperience.js';
import KnowledgeJourney from '@/components/knowledge/KnowledgeJourney.jsx';

const HomePage = () => {
  const {
    language,
    t
  } = useLanguage();
  const content = useEditorialContent('home');
  const { journey } = useKnowledgeExperience('home');
  const [tracks, setTracks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const musicStructuredData = React.useMemo(() => {
    const recordingSchemas = tracks.map((track) => {
      const fileUrl = track.file_url || (track.file ? pb.files.getURL(track, track.file) : null);
      const artworkUrl = track.artwork ? pb.files.getURL(track, track.artwork) : (track.cover_art_url || null);
      return getMusicRecordingSchema(track, fileUrl, artworkUrl);
    });
    return [...getMusicAlbumSchemas(tracks), ...recordingSchemas];
  }, [tracks]);

  const fetchTracks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await pb.collection('unified_music_library').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setTracks(res);
    } catch (err) {
      setError(t('audio_error'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTracks();
  }, []);

  return <ErrorBoundary name="HomePage">
      <div className="flex flex-col w-full bg-background selection:bg-primary/20 selection:text-primary-foreground">
        <SEOHead
          pageType={content.pageType}
          title={content.title}
          description={content.summary}
          breadcrumbName={content.breadcrumbName}
          ogImage={content.og?.image}
          structuredData={musicStructuredData}
        />

        <Helmet>
          <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} />
        </Helmet>
        
        {/* HERO SECTION */}
        <section className="relative min-h-[95svh] flex flex-col justify-center overflow-hidden bg-black">
          <div className="absolute inset-0 z-0">
            <img src={content.heroImage.url} alt={content.heroImage.alt} className="w-full h-full object-cover object-center opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background" />
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10 text-center flex flex-col items-center">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 1.5,
            ease: [0.2, 0.8, 0.2, 1]
          }} className="max-w-4xl">
              <span className="inline-flex items-center gap-2 tracking-[0.3em] uppercase text-xs sm:text-sm font-medium text-primary/90 mb-8 bg-black/30 px-5 py-2 rounded-full backdrop-blur-md border border-primary/20">
                <Sparkles className="w-4 h-4" />
                {t('hero_subheadline')}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-white mb-8 leading-[1.1] text-balance drop-shadow-2xl">
                {t('hero_headline')}
              </h1>
              <p className="text-lg md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto font-light leading-relaxed text-balance">
                {t('hero_intro')}
              </p>

              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm md:text-base text-white/70 italic mb-8 max-w-2xl mx-auto font-light"
              >
                {t('hero_listenFirst')}
              </motion.p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a href="#listen" className="touch-target px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:brightness-110 transition-all duration-300 shadow-lg shadow-primary/20 flex items-center gap-3">
                  <Play className="w-5 h-5 fill-current" />
                  {t('hero_cta')}
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* AUDIO PLAYER SECTION */}
        <section id="listen" className="py-32 relative bg-background border-b border-border/40">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-20 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
                {t('audio_title')}
              </h2>
              <p className="text-muted-foreground text-lg font-light text-balance leading-relaxed">
                {t('audio_text')}
              </p>
            </div>

            {isLoading ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {[...Array(8)].map((_, i) => <TrackCardSkeleton key={i} />)}
              </div> : error ? <div className="py-20 text-center border border-destructive/20 rounded-2xl bg-destructive/5 flex flex-col items-center justify-center space-y-4">
                <AlertCircle className="w-10 h-10 text-destructive" />
                <p className="text-muted-foreground max-w-md">{error}</p>
                <button onClick={fetchTracks} className="mt-4 px-6 py-3 bg-background border border-border rounded-full text-sm hover:bg-muted transition-colors flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" /> {t('audio_retry')}
                </button>
              </div> : tracks.length === 0 ? <div className="py-32 text-center border border-border/40 rounded-2xl bg-muted/30">
                <p className="text-muted-foreground font-serif text-xl italic">
                  {t('audio_empty')}
                </p>
              </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                {tracks.map((track, i) => <motion.div key={track.id} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true,
              margin: "-50px"
            }} transition={{
              duration: 0.6,
              delay: Math.min(i * 0.1, 0.5)
            }}>
                    <TrackCard track={track} layout="grid" />
                  </motion.div>)}
              </div>}
          </div>
        </section>

        {/* WHY AI SECTION */}
        <section className="py-32 bg-muted/30 relative overflow-hidden">
          {/* Vibrant Cosmic Eye Artwork */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0">
            <img src="https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/7e771161027770413dd238d5044c3d79.png" alt="Cosmic Eye Artwork" className="w-[140%] md:w-[90%] lg:w-[70%] h-auto object-contain opacity-20 mix-blend-screen animate-pulse-slow drop-shadow-2xl" />
          </div>
          
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="space-y-8">
              <Leaf className="w-10 h-10 text-primary mx-auto opacity-80" />
              <h2 className="text-3xl md:text-5xl font-serif text-foreground leading-tight text-balance">
                {t('ai_title')}
              </h2>
              <div className="space-y-6 text-lg md:text-xl text-muted-foreground font-light leading-relaxed text-balance">
                <p>{t('ai_text')}</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="py-32 relative bg-background border-t border-border/40">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-10">
            <Info className="w-12 h-12 text-primary mx-auto opacity-80" />
            <h2 className="text-3xl md:text-5xl font-serif text-foreground">
              {t('about_title')}
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto text-balance">
              {t('about_text')}
            </p>
            
            <div className="pt-8 space-y-6">
              <p className="text-sm md:text-base text-muted-foreground/60 font-serif italic leading-relaxed whitespace-pre-line text-balance mx-auto">
                Some ideas begin as sound.{"\n\n"}Others continue as words.{"\n\n"}When listening becomes reflection,{"\n"}the journey continues.
              </p>
              <div className="pt-2">
                <a
                  href="https://avonae.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-primary/80 hover:text-primary transition-colors duration-300"
                >
                  Visit Avonae →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* RESONANCE NETWORK SECTION */}
        <ResonanceNetwork />

        {/* KNOWLEDGE JOURNEY (Phase XII) — graph-derived reading path, optional */}
        <section className="py-24 relative bg-background border-t border-border/40">
          <KnowledgeJourney journey={journey} />
        </section>

        {/* DONATION SECTION (Button removed as per request, keeping text to guide to player) */}
        <section className="py-32 relative bg-primary/5 border-t border-primary/10">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-10">
            <Heart className="w-12 h-12 text-primary mx-auto opacity-80" />
            <h2 className="text-3xl md:text-5xl font-serif text-foreground">
              {t('donation_title')}
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto text-balance">
              {t('donation_text')}
            </p>
            <p className="text-sm text-muted-foreground/60 pt-4">
              {t('donation_accept')}
            </p>
          </div>
        </section>

      </div>
    </ErrorBoundary>;
};

export default HomePage;