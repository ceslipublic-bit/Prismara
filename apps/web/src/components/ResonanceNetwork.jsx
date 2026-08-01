import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { Globe, ArrowRight } from 'lucide-react';

const ResonanceNetwork = () => {
  const { t } = useLanguage();

  return (
    <section className="py-32 relative bg-secondary/10 border-t border-border/40">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-16">
        
        {/* Main Content */}
        <div className="space-y-8">
          <Globe className="w-12 h-12 text-primary mx-auto opacity-80" />
          <h2 className="text-3xl md:text-5xl font-serif text-foreground">
            {t('resonance_title')}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto text-balance">
            {t('resonance_mainText')}
          </p>
        </div>

        {/* Listening Points */}
        <div className="space-y-6 opacity-80">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground/50 font-medium">
            {t('resonance_listeningPoints')}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 text-sm md:text-base text-muted-foreground/80 font-serif">
            <span>Germany</span>
            <span className="w-1 h-1 rounded-full bg-primary/30"></span>
            <span>Philippines</span>
            <span className="w-1 h-1 rounded-full bg-primary/30"></span>
            <span>Japan</span>
            <span className="w-1 h-1 rounded-full bg-primary/30"></span>
            <span>Switzerland</span>
            <span className="w-1 h-1 rounded-full bg-primary/30"></span>
            <span>Austria</span>
          </div>
        </div>

        {/* Become a Listening Point */}
        <div className="max-w-2xl mx-auto space-y-4 text-center">
          <h3 className="text-xl md:text-2xl font-serif text-foreground/90">
            {t('resonance_becomeListeningPoint')}
          </h3>
          <p className="text-base md:text-lg text-muted-foreground font-light leading-relaxed text-balance">
            {t('resonance_becomeListeningPointText')}
          </p>
        </div>

        {/* Featured Card */}
        <div className="p-8 md:p-10 bg-muted/40 border border-border/50 rounded-2xl max-w-2xl mx-auto text-left relative overflow-hidden shadow-sm">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-primary/60"></div>
          <h3 className="text-xl md:text-2xl font-serif text-foreground mb-4">
            {t('resonance_featured')}
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed text-balance">
            {t('resonance_featuredDesc')}
          </p>
          <p className="text-sm text-muted-foreground/80 italic mb-8 leading-relaxed text-balance border-l-2 border-primary/20 pl-4">
            {t('resonance_gontaniQuestion')}
          </p>
          <a
            href="https://gontani.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full hover:brightness-110 transition-all duration-300"
          >
            {t('resonance_visitButton')}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        
      </div>
    </section>
  );
};

export default ResonanceNetwork;