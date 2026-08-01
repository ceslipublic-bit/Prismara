import React from 'react';
import { motion } from 'framer-motion';
import SEOHead from '@/components/SEOHead.jsx';
import SplashArtButton from '@/components/SplashArtButton.jsx';
import { Users, Music, Sparkles, ArrowUpRight } from 'lucide-react';

const SplashDivider = ({ color = 'pink' }) => (
  <div className="w-full h-px relative my-16">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[hsl(var(--splash-color))] to-transparent opacity-20" style={{ '--splash-color': `var(--splash-${color})` }} />
    <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-px bg-[hsl(var(--splash-color))] opacity-50 blur-[2px]" style={{ '--splash-color': `var(--splash-${color})` }} />
  </div>
);

const CollaboratorRow = ({ name, role, focus, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.5, delay }}
    className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 border-b border-white/5 hover:bg-white/[0.02] transition-colors duration-300"
  >
    <div className="flex items-center gap-6 mb-4 sm:mb-0">
      <div className="w-10 h-10 rounded-full bg-card border border-white/10 flex items-center justify-center group-hover:border-[hsl(var(--splash-pink))]/50 transition-colors duration-300">
        <Music className="w-4 h-4 text-muted-foreground group-hover:text-[hsl(var(--splash-pink))] transition-colors duration-300" />
      </div>
      <div>
        <h3 className="text-lg font-serif text-foreground group-hover:text-[hsl(var(--splash-pink))] transition-colors duration-300">{name}</h3>
        <p className="text-xs tracking-widest uppercase text-muted-foreground mt-1">{role}</p>
      </div>
    </div>
    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-8">
      <span className="text-sm text-muted-foreground font-light italic">{focus}</span>
      <button className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-white/30 transition-all duration-300" aria-label={`View ${name} profile`}>
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </div>
  </motion.div>
);

const CollaboratorsPage = () => {
  return (
    <div className="bg-background min-h-screen pt-24 pb-32 selection:bg-[hsl(var(--splash-pink))]/20 selection:text-foreground">
      <SEOHead 
        pageType="article"
        title="Collaborators & Cooperators | Prismara Quest"
        description="The heart of Prismara. Meet the musicians, producers, and vocalists who engage with AI as a co-writer in the emotional narrative."
      />

      <div className="max-w-[90rem] mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-24 pt-12"
        >
          <span className="inline-flex items-center justify-center gap-2 text-[10px] font-medium tracking-[0.3em] uppercase text-[hsl(var(--splash-pink))] mb-6 px-4 py-1.5 rounded-full border border-[hsl(var(--splash-pink))]/20 bg-[hsl(var(--splash-pink))]/5">
            <Users className="w-3 h-3" />
            Friends & Partners
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8 leading-tight" style={{ textShadow: '0 0 30px hsla(var(--splash-pink), 0.15)' }}>
            Collaborators & Cooperators
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed font-light">
            The heart of Prismara. Musicians, producers, composers, and vocalists who engage with AI not as a tool, but as a co-writer in the emotional narrative.
          </p>
        </motion.div>

        <SplashDivider color="pink" />

        <div className="max-w-4xl mx-auto mb-24">
          <div className="border-t border-white/5">
            <CollaboratorRow name="Elias Thorne" role="Composer / Sound Designer" focus="Algorithmic Harmony" delay={0.1} />
            <CollaboratorRow name="Maya Chen" role="Vocalist / Lyricist" focus="Philosophical Narratives" delay={0.2} />
            <CollaboratorRow name="Kaelen Vance" role="Producer" focus="Experimental Beats" delay={0.3} />
            <CollaboratorRow name="Sarah Al-Fayed" role="Multi-instrumentalist" focus="Cultural Fusion" delay={0.4} />
            <CollaboratorRow name="Julian Frost" role="Audio Engineer" focus="Spatial Audio & Refraction" delay={0.5} />
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center p-12 rounded-3xl border border-[hsl(var(--splash-pink))]/10 bg-[hsl(var(--splash-pink))]/[0.02] relative overflow-hidden"
        >
          <Sparkles className="w-12 h-12 text-[hsl(var(--splash-pink))] mb-6 opacity-80" />
          <h2 className="text-2xl font-serif text-foreground mb-4">Join the Vanguard</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8 font-light">
            We are always seeking visionary artists who want to explore the intersection of human emotion and artificial intelligence.
          </p>
          <SplashArtButton label="Apply to Collaborate" variant="primary" splashColor="pink" />
        </motion.div>
      </div>
    </div>
  );
};

export default CollaboratorsPage;