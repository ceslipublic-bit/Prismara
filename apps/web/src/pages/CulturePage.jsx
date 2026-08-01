import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import SEOHead from '@/components/SEOHead.jsx';
import { useEditorialContent } from '@/hooks/useEditorialContent.js';

const CulturePage = () => {
  const { language, t } = useLanguage();
  const content = useEditorialContent('culture');

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-background">
      <SEOHead
        pageType={content.pageType}
        title={content.title}
        description={content.summary}
        breadcrumbName={content.breadcrumbName}
      />
      <Helmet>
        <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} />
      </Helmet>
      
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight">
          {t('nav_culture')}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed text-balance whitespace-pre-line">
          {content.body}
        </p>
      </div>
    </div>
  );
};

export default CulturePage;