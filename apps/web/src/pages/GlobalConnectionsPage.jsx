import React from 'react';
import { motion } from 'framer-motion';
import SEOHead from '@/components/SEOHead.jsx';
import SplashArtButton from '@/components/SplashArtButton.jsx';
import { Globe2, MapPin, Network } from 'lucide-react';

const SplashDivider = ({ color = 'green' }) => (
  <div className="w-full h-px relative my-16">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[hsl(var(--splash-color))] to-transparent opacity-20" style={{ '--splash-color': `var(--splash-${color})` }} />
    <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-px bg-[hsl(var(--splash-color))] opacity-50 blur-[2px]" style={{ '--splash-color': `var(--splash-${color})` }} />
  </div>
);

const RegionCard = ({ region, count, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.5, delay }}
    className="p-8 rounded-2xl bg-card/40 border border-white/5 hover:border-[hsl(var(--splash-green))]/30 transition-all duration-500 flex flex-col h-full"
  >
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <MapPin className="w-5 h-5 text-[hsl(var(--splash-green))]" />
        <h3 className="text-xl font-serif text-foreground">{region}</h3>
      </div>
      <span className="text-xs font-medium tracking-widest text-muted-foreground bg-background px-3 py-1 rounded-full border border-white/5">
        {count} Nodes
      </span>
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed font-light mt-auto">
      {description}
    </p>
  </motion.div>
);

const GlobalConnectionsPage = () => {
  return (
    <div className="bg-background min-h-screen pt-24 pb-32 selection:bg-[hsl(var(--splash-green))]/20 selection:text-foreground">
      <SEOHead 
        pageType="article"
        title="Global Connections | Prismara Quest"
        description="A visual directory of the invisible threads connecting us. Every collaboration spans continents, merging diverse cultural rhythms."
      />

      <div className="max-w-[90rem] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-24 pt-12"
        >
          <span className="inline-flex items-center justify-center gap-2 text-[10px] font-medium tracking-[0.3em] uppercase text-[hsl(var(--splash-green))] mb-6 px-4 py-1.5 rounded-full border border-[hsl(var(--splash-green))]/20 bg-[hsl(var(--splash-green))]/5">
            <Globe2 className="w-3 h-3" />
            Friends & Partners
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8 leading-tight" style={{ textShadow: '0 0 30px hsla(var(--splash-green), 0.15)' }}>
            Global Connections
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed font-light">
            A directory of the invisible threads connecting us. Every collaboration spans continents, merging diverse cultural rhythms into a unified harmonic field.
          </p>
        </motion.div>

        <SplashDivider color="green" />

        {/* Abstract Map Visualization Placeholder */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full h-[400px] rounded-3xl border border-white/5 bg-card/20 mb-24 relative overflow-hidden flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[url('https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/c5c53ef1d271467ec2d293994d90d656.jpg')] bg-cover bg-center opacity-10 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[hsl(var(--splash-green))]/5 to-transparent" />
          
          <div className="relative z-10 text-center">
            <Network className="w-16 h-16 text-[hsl(var(--splash-green))] mx-auto mb-4 opacity-50 animate-pulse" />
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground">Interactive Map Coming Soon</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          <RegionCard 
            region="Europe" 
            count="42" 
            description="A dense network of classical composers and electronic pioneers blending centuries of tradition with modern synthesis."
            delay={0.1}
          />
          <RegionCard 
            region="North America" 
            count="56" 
            description="Hubs of experimental production and independent radio stations pushing the boundaries of algorithmic sound."
            delay={0.2}
          />
          <RegionCard 
            region="Asia" 
            count="38" 
            description="Innovators integrating traditional acoustic instruments with cutting-edge spatial audio and AI generation."
            delay={0.3}
          />
          <RegionCard 
            region="South America" 
            count="24" 
            description="Vibrant rhythmic collaborations exploring the intersection of cultural heritage and digital futures."
            delay={0.4}
          />
        </div>

        <div className="text-center">
          <SplashArtButton label="Register Your Node" variant="secondary" splashColor="green" />
        </div>
      </div>
    </div>
  );
};

export default GlobalConnectionsPage;