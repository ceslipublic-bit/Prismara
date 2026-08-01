import React from 'react';
import { motion } from 'framer-motion';
import SEOHead from '@/components/SEOHead.jsx';
import SplashArtButton from '@/components/SplashArtButton.jsx';
import GontaniSection from '@/components/GontaniSection.jsx';
import { Radio, Users, HeartHandshake, Globe2, ArrowRight } from 'lucide-react';

const NetworkCard = ({ title, description, Icon, delay, splashColor }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className="group relative flex flex-col h-full bg-card/40 backdrop-blur-sm border border-white/5 rounded-2xl p-8 transition-all duration-500 overflow-hidden"
    style={{ '--card-splash': `var(--splash-${splashColor})` }}
  >
    {/* Background Splash effect on hover */}
    <div 
      className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700 pointer-events-none"
      style={{ background: `linear-gradient(135deg, transparent, hsl(var(--card-splash)))` }} 
    />
    
    {/* Border glow trick */}
    <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-[hsl(var(--card-splash))]/30 transition-colors duration-500" />
    
    <div className="relative z-10 flex flex-col h-full">
      <div className="w-14 h-14 rounded-full bg-background border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-500 relative overflow-hidden" style={{ borderColor: 'var(--white-10)' }}>
        <div className="absolute inset-0 bg-[hsl(var(--card-splash))] opacity-0 group-hover:opacity-20 blur-md transition-all duration-500" />
        <Icon className="w-6 h-6 text-muted-foreground transition-colors duration-500 relative z-10 group-hover:text-foreground" />
      </div>
      
      <h3 className="text-2xl font-serif text-foreground mb-4 transition-colors duration-500 group-hover:text-[hsl(var(--card-splash))]">{title}</h3>
      <p className="text-muted-foreground leading-relaxed font-light mb-8 flex-grow">
        {description}
      </p>
      
      <div className="mt-auto pt-6 border-t border-white/5 flex items-center text-xs tracking-widest uppercase font-medium text-muted-foreground group-hover:text-foreground transition-all duration-500">
        <span>Explore Connection</span>
        <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
      </div>
    </div>
  </motion.div>
);

const SplashDivider = ({ color = 'gold' }) => (
  <div className="w-full h-px relative my-0">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[hsl(var(--splash-color))] to-transparent opacity-20" style={{ '--splash-color': `var(--splash-${color})` }} />
    <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-px bg-[hsl(var(--splash-color))] opacity-50 blur-[2px]" style={{ '--splash-color': `var(--splash-${color})` }} />
  </div>
);

const CommunityPage = () => {
  return (
    <div className="bg-background min-h-screen flex flex-col selection:bg-[hsl(var(--splash-teal))]/20 selection:text-foreground">
      <SEOHead 
        pageType="community"
        title="The Network | Prismara Quest Creative Collaboration"
        description="Join the Prismara global network. A creative field where musicians, radio hosts, broadcasters, and partners collaborate to transform emotion into sound."
      />

      {/* Hero Section */}
      <section className="relative w-full min-h-[90svh] flex flex-col items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0 bg-black">
          <motion.img 
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
            transition={{ duration: 2, ease: "easeOut" }}
            src="https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/9596562803086a1feb27ce8b6fa52444.png" 
            alt="Prismatic abstract refraction representing global connection" 
            className="w-full h-full object-cover mix-blend-screen opacity-50 animate-slow-pan" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center pt-32 pb-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <span className="inline-block tracking-[0.4em] uppercase text-xs font-medium text-[hsl(var(--splash-teal))] mb-8 py-2 px-6 rounded-full border border-[hsl(var(--splash-teal))]/20 bg-[hsl(var(--splash-teal))]/5 backdrop-blur-md">
              Global Resonance
            </span>
            <h1 className="editorial-headline text-foreground mb-8" style={{ textShadow: '0 0 30px hsla(var(--splash-teal), 0.2)' }}>
              The Network
            </h1>
            <p className="prose-passage text-muted-foreground mb-12 max-w-2xl mx-auto">
              We are not isolated nodes. We are a spectrum. Join a borderless community of artists, broadcasters, and creative technologists uniting to push the limits of collaborative creation.
            </p>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-muted-foreground opacity-50"
        >
          <div className="w-px h-16 bg-gradient-to-b from-[hsl(var(--splash-teal))] to-transparent" />
        </motion.div>
      </section>

      {/* Main Content Sections */}
      <section className="py-32 relative z-20 bg-background">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6 italic">Voices of the Spectrum</h2>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              Discover the pillars of our creative ecosystem. From independent broadcasters amplifying new sounds to the artists engineering them, our network thrives on mutual inspiration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <NetworkCard 
              title="Radio Hosts & Broadcasters" 
              description="The curators of the airwaves. Global music platforms and independent stations that broadcast our synthesized creations to audiences seeking the avant-garde."
              Icon={Radio}
              delay={0.1}
              splashColor="blue"
            />
            <NetworkCard 
              title="Collaborators & Cooperators" 
              description="The heart of Prismara. Musicians, producers, composers, and vocalists who engage with AI not as a tool, but as a co-writer in the emotional narrative."
              Icon={Users}
              delay={0.2}
              splashColor="pink"
            />
            <NetworkCard 
              title="Friends & Partners" 
              description="Organizations, labels, and creative communities that share our vision for an artist-led technological renaissance. Building the infrastructure of tomorrow's sound."
              Icon={HeartHandshake}
              delay={0.3}
              splashColor="gold"
            />
            <NetworkCard 
              title="Global Connections" 
              description="A visual directory of the invisible threads connecting us. Every collaboration spans continents, merging diverse cultural rhythms into a unified harmonic field."
              Icon={Globe2}
              delay={0.4}
              splashColor="green"
            />
          </div>
        </div>
      </section>

      <SplashDivider color="pink" />
      <GontaniSection />
      <SplashDivider color="purple" />

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-background">
        {/* Ambient background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="w-[500px] h-[500px] bg-[hsl(var(--splash-teal))] opacity-[0.05] blur-[100px] rounded-full" />
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8">Refract Your Vision</h2>
            <p className="text-xl text-muted-foreground font-light mb-12 max-w-2xl mx-auto">
              Ready to introduce your voice to the spectrum? Connect with other creators and explore the boundaries of augmented composition.
            </p>
            <SplashArtButton 
              label="Join the Network" 
              variant="primary" 
              splashColor="teal" 
              size="lg" 
              className="shadow-[0_0_40px_hsla(var(--splash-teal),0.15)]"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CommunityPage;