import React from 'react';
import { motion } from 'framer-motion';
import SEOHead from '@/components/SEOHead.jsx';
import SplashArtButton from '@/components/SplashArtButton.jsx';
import { Radio, Mic, Headphones, Globe } from 'lucide-react';

const SplashDivider = ({ color = 'blue' }) => (
  <div className="w-full h-px relative my-16">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[hsl(var(--splash-color))] to-transparent opacity-20" style={{ '--splash-color': `var(--splash-${color})` }} />
    <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-px bg-[hsl(var(--splash-color))] opacity-50 blur-[2px]" style={{ '--splash-color': `var(--splash-${color})` }} />
  </div>
);

const HostCard = ({ name, station, location, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.6, delay }}
    className="group relative p-8 rounded-2xl bg-card/30 border border-white/5 hover:border-[hsl(var(--splash-blue))]/30 transition-all duration-500 overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--splash-blue))]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10">
      <div className="w-12 h-12 rounded-full bg-background border border-white/10 flex items-center justify-center mb-6 group-hover:border-[hsl(var(--splash-blue))]/50 transition-colors duration-500">
        <Mic className="w-5 h-5 text-muted-foreground group-hover:text-[hsl(var(--splash-blue))] transition-colors duration-500" />
      </div>
      <h3 className="text-xl font-serif text-foreground mb-1">{name}</h3>
      <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-[hsl(var(--splash-blue))] mb-4">
        <span>{station}</span>
        <span className="w-1 h-1 rounded-full bg-white/20" />
        <span className="text-muted-foreground">{location}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed font-light">
        {description}
      </p>
    </div>
  </motion.div>
);

const RadioHostsPage = () => {
  return (
    <div className="bg-background min-h-screen pt-24 pb-32 selection:bg-[hsl(var(--splash-blue))]/20 selection:text-foreground">
      <SEOHead 
        pageType="article"
        title="Radio Hosts & Broadcasters | Prismara Quest"
        description="The curators of the airwaves. Discover the global music platforms and independent stations broadcasting our synthesized creations."
      />

      <div className="max-w-[90rem] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-24 pt-12"
        >
          <span className="inline-flex items-center justify-center gap-2 text-[10px] font-medium tracking-[0.3em] uppercase text-[hsl(var(--splash-blue))] mb-6 px-4 py-1.5 rounded-full border border-[hsl(var(--splash-blue))]/20 bg-[hsl(var(--splash-blue))]/5">
            <Radio className="w-3 h-3" />
            Friends & Partners
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8 leading-tight" style={{ textShadow: '0 0 30px hsla(var(--splash-blue), 0.15)' }}>
            Radio Hosts & Broadcasters
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed font-light">
            The curators of the airwaves. Global music platforms and independent stations that broadcast our synthesized creations to audiences seeking the avant-garde.
          </p>
        </motion.div>

        <SplashDivider color="blue" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <HostCard 
            name="Echoes of Tomorrow" 
            station="Resonance FM" 
            location="London, UK" 
            description="A weekly deep dive into the intersection of algorithmic composition and human emotion, featuring exclusive premieres from the Prismara vault."
            delay={0.1}
          />
          <HostCard 
            name="The Synthesis Hour" 
            station="KEXP" 
            location="Seattle, USA" 
            description="Exploring the boundaries of experimental sound design. The Synthesis Hour regularly highlights our avant-garde and science-inspired tracks."
            delay={0.2}
          />
          <HostCard 
            name="Lumina Frequencies" 
            station="NTS Radio" 
            location="Global" 
            description="Curating the finest in ambient, philosophical, and culturally rich AI-assisted music. A true partner in expanding the sonic spectrum."
            delay={0.3}
          />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center p-12 rounded-3xl border border-white/5 bg-card/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[hsl(var(--splash-blue))] opacity-[0.02] pointer-events-none" />
          <Globe className="w-12 h-12 text-[hsl(var(--splash-blue))] mx-auto mb-6 opacity-50" />
          <h2 className="text-2xl font-serif text-foreground mb-4">Amplify the Spectrum</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8 font-light">
            Are you a broadcaster or station manager interested in featuring Prismara's unique catalog of human-AI collaborative music?
          </p>
          <SplashArtButton label="Partner With Us" variant="primary" splashColor="blue" />
        </motion.div>
      </div>
    </div>
  );
};

export default RadioHostsPage;