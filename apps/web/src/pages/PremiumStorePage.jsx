import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Filter, Play, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import apiServerClient from '@/lib/apiServerClient';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

const TIERS = ['Masterpieces', 'Refined Selections', 'Emerging Voices', 'Experimental Sounds'];

const PremiumStorePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTier = searchParams.get('tier') || 'all';
  const { playTrack } = useAudioPlayer();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState(initialTier);

  useEffect(() => {
    const fetchTracks = async () => {
      setLoading(true);
      try {
        let filterStr = selectedTier !== 'all' 
          ? `tier = "${selectedTier}"` 
          : `tier = "Masterpieces" || tier = "Refined Selections" || tier = "Emerging Voices" || tier = "Experimental Sounds"`;
          
        const records = await pb.collection('music_library').getList(1, 50, {
          filter: filterStr,
          sort: '-created',
          $autoCancel: false
        });
        setTracks(records.items);
      } catch (err) {
        toast.error('Failed to load store');
      } finally {
        setLoading(false);
      }
    };
    fetchTracks();
  }, [selectedTier]);

  const handleTierChange = (value) => {
    setSelectedTier(value);
    if (value === 'all') searchParams.delete('tier');
    else searchParams.set('tier', value);
    setSearchParams(searchParams);
  };

  const handlePurchase = async (track) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to acquire premium tracks');
      navigate('/login');
      return;
    }
    
    try {
      const response = await apiServerClient.fetch('/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 9.99, // Default price since music_library doesn't have price field
          productName: `${track.title} - ${track.artist}`,
          successUrl: window.location.origin + '/success?session_id={CHECKOUT_SESSION_ID}&track_id=' + track.id,
          cancelUrl: window.location.origin + '/cancel'
        })
      });
      if (!response.ok) throw new Error('Checkout failed');
      const data = await response.json();
      window.open(data.url, '_blank');
    } catch (err) {
      toast.error('Failed to initialize transaction');
    }
  };

  const getArtworkUrl = (track) => {
    if (track.artwork) return pb.files.getUrl(track, track.artwork);
    if (track.cover_art_url) return track.cover_art_url;
    return null;
  };

  return (
    <>
      <Helmet>
        <title>Premium Store | Prismara</title>
        <meta name="description" content="Acquire exclusive audio artifacts from the Prismara Premium Vault" />
      </Helmet>

      <div className="min-h-screen relative bg-background pb-32">
        {/* Layered Earth / Space Overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img 
            src="https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/8363b41c511ad2ff271a82304876c611.jpg" 
            alt="" 
            className="absolute top-0 right-0 w-[120%] md:w-[80%] h-auto opacity-10 blend-screen transform rotate-12 -translate-y-1/4 translate-x-1/4 filter saturate-150 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 relative z-10">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-8">
            <div>
              <h1 className="text-fluid-heading font-display font-bold uppercase tracking-tighter mb-2 mix-blend-exclusion">Premium Vault</h1>
              <p className="text-lg text-accent font-light uppercase tracking-widest">Exclusive Sonic Artifacts</p>
            </div>
            
            <div className="shrink-0 w-full md:w-64">
              <Select value={selectedTier} onValueChange={handleTierChange}>
                <SelectTrigger className="w-full bg-transparent border-white/20 rounded-none text-foreground font-display uppercase tracking-widest text-xs h-12 hover:border-accent transition-colors">
                  <Filter className="w-4 h-4 mr-3 text-accent" />
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="bg-card border-white/10 rounded-none">
                  <SelectItem value="all" className="font-display uppercase text-xs text-card-foreground focus:bg-accent/20 focus:text-accent">Complete Collection</SelectItem>
                  {TIERS.map(tier => (
                    <SelectItem key={tier} value={tier} className="font-display uppercase text-xs text-card-foreground focus:bg-accent/20 focus:text-accent">{tier}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-square rounded-none bg-secondary/50" />
                  <Skeleton className="h-6 w-3/4 rounded-none bg-secondary/50" />
                  <Skeleton className="h-10 w-full rounded-none bg-secondary/50" />
                </div>
              ))}
            </div>
          ) : tracks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
              {tracks.map((track) => {
                const artworkUrl = getArtworkUrl(track);
                return (
                  <div key={track.id} className="group flex flex-col h-full glass-panel border-transparent hover:border-white/20 transition-colors p-4">
                    <div className="aspect-square relative overflow-hidden mb-6 bg-secondary border border-white/5">
                      {artworkUrl ? (
                        <img src={artworkUrl} alt={track.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter saturate-50 group-hover:saturate-100" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent" />
                      )}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                        <Button onClick={() => playTrack(track, tracks)} className="w-20 h-20 rounded-none bg-accent hover:bg-white text-accent-foreground border border-transparent hover:scale-105 transition-transform shadow-2xl">
                          <Play className="w-8 h-8 ml-1" />
                        </Button>
                      </div>
                      <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
                        {track.tier && (
                          <div className="px-3 py-1 bg-black/80 backdrop-blur-md text-[10px] font-display font-bold text-accent uppercase tracking-widest border border-white/10 shadow-lg">
                            {track.tier}
                          </div>
                        )}
                        {track.lyrics && (
                          <div className="px-3 py-1 bg-black/80 backdrop-blur-md text-[10px] font-display font-bold text-primary uppercase tracking-widest border border-primary/20 flex items-center gap-1 shadow-lg">
                            <FileText className="w-3 h-3" /> Lyrics
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-col flex-1">
                      <h3 className="text-2xl font-display font-bold uppercase tracking-tight text-foreground mb-1 group-hover:text-accent transition-colors">{track.title}</h3>
                      <p className="text-muted-foreground font-light mb-6">{track.artist}</p>
                      
                      <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between">
                        <span className="text-xl font-display font-bold text-primary tabular-nums tracking-wider">$9.99</span>
                        <Button onClick={() => handlePurchase(track)} className="bg-primary text-primary-foreground hover:bg-white rounded-none font-display uppercase tracking-widest text-xs h-10 px-6">
                          Acquire
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-32 glass-panel border-white/5">
              <p className="font-display uppercase tracking-widest text-muted-foreground">The vault is currently empty.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PremiumStorePage;