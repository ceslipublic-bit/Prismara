import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import SEOHead from '@/components/SEOHead.jsx';
import { motion } from 'framer-motion';
import { useEditorialContent } from '@/hooks/useEditorialContent.js';

const AboutPage = () => {
  const { t } = useLanguage();
  const content = useEditorialContent('about');

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-24 px-6 bg-background">
      <SEOHead
        pageType={content.pageType}
        title={content.title}
        description={content.summary}
        breadcrumbName={content.breadcrumbName}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto text-center space-y-12"
      >
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-serif text-foreground tracking-tight">
            {t('about_title')}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed text-balance">
            {t('about_text')}
          </p>
        </div>

        {/* Reflective Text Block */}
        <div className="pt-16 mt-16 border-t border-border/40 space-y-8">
          <div className="text-sm md:text-base text-muted-foreground/70 font-serif italic leading-loose whitespace-pre-line">
            {t('about_avonaeReflection')}
          </div>
          <a
            href="https://avonae.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium text-primary/80 hover:text-primary transition-colors duration-300 tracking-wide"
          >
            {t('about_visitAvonae')}
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutPage;