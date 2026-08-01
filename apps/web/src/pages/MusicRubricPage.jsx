import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import pb from '@/lib/pocketbaseClient';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';

const CATEGORIES = [{
  id: 'Philosophy',
  title: 'Philosophy',
  desc: 'Deep existential explorations through sound.',
  image: 'https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/bdbb35cfee742bb80001637ab34a99ce.jpg',
  blend: 'blend-screen opacity-20'
}, {
  id: 'Culture',
  title: 'Culture',
  desc: 'Sonic reflections of societal movements.',
  image: 'https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/b0ad014fd6c0ad6d40844d1a267d7f2d.jpg',
  blend: 'blend-overlay opacity-30 saturate-150'
}, {
  id: 'Arts',
  title: 'Arts',
  desc: 'Pure aesthetic expression and creativity.',
  image: 'https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/8363b41c511ad2ff271a82304876c611.jpg',
  blend: 'blend-screen opacity-10'
}, {
  id: 'Science',
  title: 'Science',
  desc: 'Methodical, structured, and precise compositions.',
  image: 'https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/5df86de704c9675bf77318ad59fa28bc.jpg',
  blend: 'blend-multiply opacity-40'
}];

const MusicRubricPage = () => {
  const navigate = useNavigate();
  const { playTrack } = useAudioPlayer();
  const [groupedTracks, setGroupedTracks] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRubric = async () => {
      try {
        const records = await pb.collection('unified_music_library').getFullList({
          sort: '-created',
          $autoCancel: false
        });
        const grouped = records.reduce((acc, t) => {
          const cat = t.rubric_category || 'None';
          if (!acc[cat]) acc[cat] = [];
          acc[cat].push(t);
          return acc;
        }, {});
        setGroupedTracks(grouped);
      } finally {
        setLoading(false);
      }
    };
    fetchRubric();
  }, []);

  // FIXED: getUrl -> getURL
  const getArtworkUrl = (track) => {
    if (track.artwork) return pb.files.getURL(track, track.artwork);
    if (track.cover_art_url) return track.cover_art_url;
    return null;
  };

  return (
    <>
      <Helmet>
        <title>The Rubric - Prismara</title>
        <meta name="description" content="Explore the taxonomic approach to sonic curation on Prismara" />
      </Helmet>

      <div className="bg-background">
        <section className="py-32 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-fluid-hero font-display font-bold uppercase tracking-tighter mb-6 text-foreground">Music Rubric</h1>
          <p className="text-xl text-accent font-light max-w-2xl mx-auto uppercase tracking-widest">A taxonomic approach to sonic curation.</p>
        </section>

        {loading ? (
          <div className="max-w-7xl mx-auto px-4 pb-32 space-y-32">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-96 w-full rounded-none bg-secondary/30" />)}
          </div>
        ) : (
          <div className="pb-32">
            {CATEGORIES.map((category, index) => {
              const tracks = groupedTracks[category.id] || [];
              if (tracks.length === 0) return null;
              return (
                <section key={category.id} className="relative py-32 border-t border-white/5 overflow-hidden">
                  <div className={`absolute inset-0 pointer-events-none ${category.blend}`}>
                    <img src={category.image} alt="" className="w-full h-full object-cover grayscale-0 filter" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-80" />

                  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                      <div className="max-w-xl">
                        <span className="text-accent font-display font-bold uppercase tracking-widest text-xs mb-4 block">0{index + 1} // Classification</span>
                        <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter text-foreground leading-none mix-blend-exclusion mb-6">{category.title}</h2>
                        <p className="text-lg text-muted-foreground font-light">{category.desc}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {tracks.slice(0, 3).map(track => {
                        const artworkUrl = getArtworkUrl(track);
                        return (
                          <div key={track.id} className="group bg-background/50 backdrop-blur-md border border-white/10 p-4 hover:border-accent/50 transition-colors flex flex-col">
                            <div className="aspect-square relative overflow-hidden mb-4 bg-black">
                              {artworkUrl && <img src={artworkUrl} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />}
                              <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Button onClick={() => playTrack(track, tracks)} className="w-16 h-16 rounded-none bg-accent text-accent-foreground hover:bg-white">
                                  <Play className="w-6 h-6 ml-1" />
                                </Button>
                              </div>
                            </div>
                            <h3 className="font-display font-bold uppercase tracking-tight text-xl mb-1">{track.title}</h3>
                            <p className="text-sm text-muted-foreground font-light mb-4 flex-1">{track.artist}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default MusicRubricPage;