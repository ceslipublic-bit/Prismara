import React from 'react';
import { motion } from 'framer-motion';
import SplashArtButton from './SplashArtButton.jsx';
import { ExternalLink } from 'lucide-react';

const GontaniSection = () => {
  return (
    <section id="gontani" className="py-40 relative overflow-hidden bg-background light-through-leaves">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="bg-card/20 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-10 md:p-20 flex flex-col items-center text-center relative shadow-2xl"
        >
          {/* Subtle inner glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--splash-pink))]/5 to-transparent rounded-[2.5rem] pointer-events-none" />

          {/* Primary Artwork - Firefly */}
          <motion.div 
            className="mb-16 relative"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="absolute inset-0 rounded-full bg-[hsl(var(--splash-pink))] opacity-10 blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
            <img 
              src="https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/1753931126324_firefly_extraordinary-expression-heavenly-tapestry-of-exploding-colors-dream-visiona-959385-575Nt.jpg" 
              alt="Gontani visual aesthetic featuring firefly glow" 
              className="w-32 h-32 md:w-48 md:h-48 object-cover rounded-full mix-blend-screen shadow-[0_0_60px_hsla(var(--splash-pink),0.2)] border border-white/10"
            />
          </motion.div>

          <span className="inline-flex items-center gap-3 text-[9px] font-medium tracking-[0.4em] uppercase text-muted-foreground mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--splash-pink))] animate-pulse" />
            Creative Partner
          </span>
          
          <h2 className="text-4xl md:text-6xl font-serif text-foreground mb-12 leading-tight">
            Gontani
          </h2>
          
          <div className="max-w-2xl mx-auto flex flex-col gap-8 mb-16">
            <p className="text-xl md:text-2xl font-serif text-foreground/80 leading-relaxed italic text-balance">
              Our Japanese soul: not loud, but deep. Like moon shadows on still water.
            </p>
            
            <p className="text-base md:text-lg text-muted-foreground font-light leading-[2] text-balance">
              A quiet radical of the airwaves, lyricist, and philosopher of synthesized warmth. 
              Through his peace project <span className="text-foreground tracking-widest uppercase text-xs mx-1">CURRENTOWA</span>, 
              he turns algorithmic refraction into melodies for a world without borders. He serves as a foundational pillar in the Prismara network, defining the visual poetry that accompanies our unified audio.
            </p>
          </div>

          <SplashArtButton 
            href="https://www.gontani.com/"
            label="Explore The Vision"
            variant="secondary"
            splashColor="pink"
            icon={ExternalLink}
            size="md"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default GontaniSection;