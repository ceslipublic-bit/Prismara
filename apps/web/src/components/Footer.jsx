import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import SplashArtLogo from '@/components/SplashArtLogo.jsx';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-background border-t border-border/40 pt-24 pb-12 mt-auto relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center text-center">
        
        <Link to="/" className="inline-flex items-center gap-4 mb-8 group outline-none">
          <div className="relative flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
            <SplashArtLogo size={28} className="relative z-10 text-primary" />
          </div>
          <span className="text-xl font-serif tracking-[0.2em] text-foreground transition-all duration-500">PRISMARA</span>
        </Link>

        <p className="text-muted-foreground max-w-lg text-lg leading-relaxed font-serif italic mb-16 text-balance">
          {t('footer_text')}
        </p>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-16 text-sm tracking-widest uppercase font-medium text-muted-foreground/80">
          <Link to="/about" className="hover:text-primary transition-colors">{t('footer_mission')}</Link>
          <Link to="/philosophy" className="hover:text-primary transition-colors">{t('footer_philosophy')}</Link>
          <Link to="/archive" className="hover:text-primary transition-colors">{t('footer_archive')}</Link>
          <Link to="/knowledge-graph" className="hover:text-primary transition-colors">Knowledge Graph</Link>
          <a href="#" className="hover:text-primary transition-colors">{t('footer_privacy')}</a>
          <a href="#" className="hover:text-primary transition-colors">{t('footer_terms')}</a>
        </div>
        
        <div className="w-24 h-[1px] bg-border/60 mb-12"></div>
        
        <p className="text-xs text-muted-foreground/60 tracking-[0.2em] uppercase">
          &copy; {new Date().getFullYear()} Prismara Quest. {t('footer_copyright')}
        </p>
      </div>
    </footer>
  );
};

export default Footer;