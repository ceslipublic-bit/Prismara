import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import {
  SITE_URL,
  SITE_NAME,
  SUPPORTED_LOCALES,
  getHreflangCode,
  absoluteUrl,
  getWebPageSchema,
  toJsonLdGraph
} from '@/lib/structuredData.js';

const KEYWORD_STRATEGIES = {
  home: "AI co-creation, human-AI collaboration, creative exploration, collaborative AI, innovation quest, creative partnership, augmented creativity",
  about: "human-centered AI, creative AI tools, AI-assisted creativity, collaborative exploration, creative frontier, human-AI frontier, conscious technology, ethical AI, responsible AI",
  philosophy: "AI discovery tools, experimental collaboration, conscious AI, philosophical technology, music for deep thinking",
  culture: "innovation lab, creative experimentation, cultural AI, global innovation, world music archive",
  arts: "art + technology, creative technologists, AI for independent artists, creative innovation, experimental music",
  science: "AI-powered discovery, technology for creators, algorithmic collaboration, frequency music",
  default: "human-AI collaboration, creative exploration, Prismara Quest"
};

/**
 * SEOHead — per-page metadata: title/description/keywords, canonical URL,
 * hreflang alternates for every supported language, Open Graph, Twitter
 * Card, and a WebPage JSON-LD node (optionally merged with extra
 * structured-data nodes passed via `structuredData`).
 */
const SEOHead = ({
  title = 'Prismara Quest | Human-AI Collaboration & Creative Exploration',
  description = 'Join the Prismara Quest: a global innovation lab exploring human-AI partnership, collaborative AI, and augmented creativity in music and art.',
  keywords = '',
  pageType = 'default',
  ogImage = 'https://images.unsplash.com/photo-1699009438597-8504fc268360?auto=format&fit=crop&q=80&w=1200',
  ogUrl,
  breadcrumbName,
  structuredData = []
}) => {
  const finalKeywords = keywords || KEYWORD_STRATEGIES[pageType] || KEYWORD_STRATEGIES.default;
  const location = useLocation();
  const { language } = useLanguage();

  const canonicalUrl = ogUrl || absoluteUrl(location.pathname);
  const finalOgUrl = ogUrl || canonicalUrl;

  const webPageSchema = getWebPageSchema({
    url: location.pathname,
    title,
    description,
    breadcrumbName,
    inLanguage: language
  });

  const jsonLdGraph = toJsonLdGraph(webPageSchema, ...structuredData);

  return (
    <Helmet>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={finalKeywords} />
      <meta name="robots" content="index, follow" />

      <link rel="canonical" href={canonicalUrl} />

      {SUPPORTED_LOCALES.map((lang) => (
        <link
          key={lang}
          rel="alternate"
          hrefLang={getHreflangCode(lang)}
          href={absoluteUrl(location.pathname)}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={absoluteUrl(location.pathname)} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={finalOgUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={getHreflangCode(language)} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@prismaraquest" />

      <script type="application/ld+json">{JSON.stringify(jsonLdGraph)}</script>
    </Helmet>
  );
};

export { SITE_URL };
export default SEOHead;
