// Centralized JSON-LD structured data builders for Prismara.
// Pure functions returning plain objects — safe to JSON.stringify and
// drop into a <script type="application/ld+json"> tag via Helmet.

export const SITE_URL = 'https://prismara.quest';
export const SITE_NAME = 'Prismara Quest';
export const CREATOR_NAME = 'Cesli Vane';

export const SUPPORTED_LOCALES = [
  'en', 'de', 'fr', 'it', 'es', 'pt', 'zh', 'hi', 'ar', 'el',
  'tr', 'ru', 'uk', 'tl', 'sw', 'nl', 'sv', 'pl', 'ja', 'ko'
];

// Maps our internal language codes to BCP-47 hreflang values.
const HREFLANG_MAP = {
  en: 'en', de: 'de', fr: 'fr', it: 'it', es: 'es', pt: 'pt',
  zh: 'zh', hi: 'hi', ar: 'ar', el: 'el', tr: 'tr', ru: 'ru',
  uk: 'uk', tl: 'tl', sw: 'sw', nl: 'nl', sv: 'sv', pl: 'pl',
  ja: 'ja', ko: 'ko'
};

export function getHreflangCode(lang) {
  return HREFLANG_MAP[lang] || lang;
}

export function absoluteUrl(pathname = '/') {
  if (!pathname) return SITE_URL;
  if (pathname.startsWith('http')) return pathname;
  return `${SITE_URL}${pathname.startsWith('/') ? '' : '/'}${pathname}`;
}

// Person / Creator schema — Cesli Vane as the creative force behind Prismara.
export function getPersonSchema() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person-cesli-vane`,
    name: CREATOR_NAME,
    url: SITE_URL,
    jobTitle: 'Creator, Prismara Quest',
    description: 'Creator and guiding voice of Prismara Quest, exploring human-AI collaboration through music, philosophy, and creative practice.',
    knowsAbout: [
      'Human-AI collaboration',
      'Philosophy',
      'Music composition',
      'Creative technology',
      'Culture',
      'Arts'
    ],
    sameAs: []
  };
}

// Organization schema — Prismara as the creative platform / publisher.
export function getOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/vite.svg`
    },
    founder: {
      '@id': `${SITE_URL}/#person-cesli-vane`
    },
    description: 'Prismara Quest is a creative platform exploring human-AI collaboration through music, philosophy, culture, arts, and science.',
    knowsAbout: [
      'Human-AI collaboration',
      'Philosophy',
      'Music',
      'Culture',
      'Arts',
      'Science'
    ]
  };
}

// WebSite schema — ties the site name/URL together for search engines,
// and declares the languages available.
export function getWebsiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: 'A global innovation lab exploring human-AI partnership, collaborative creativity, and augmented artistic exploration in music and art.',
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: SUPPORTED_LOCALES.map(getHreflangCode)
  };
}

// WebPage schema for an individual page.
export function getWebPageSchema({ url, title, description, breadcrumbName, inLanguage = 'en' }) {
  return {
    '@type': 'WebPage',
    '@id': `${absoluteUrl(url)}#webpage`,
    url: absoluteUrl(url),
    name: title,
    description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: getHreflangCode(inLanguage),
    ...(breadcrumbName ? {
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Prismara',
            item: SITE_URL
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbName,
            item: absoluteUrl(url)
          }
        ]
      }
    } : {})
  };
}

// MusicRecording + AudioObject schema for a single track record from
// the `unified_music_library` PocketBase collection.
export function getMusicRecordingSchema(track, fileUrl, artworkUrl) {
  if (!track) return null;
  return {
    '@type': 'MusicRecording',
    '@id': `${SITE_URL}/#track-${track.id}`,
    name: track.title,
    byArtist: track.artist
      ? { '@type': 'MusicGroup', name: track.artist }
      : { '@id': `${SITE_URL}/#person-cesli-vane` },
    ...(track.album ? { inAlbum: { '@type': 'MusicAlbum', name: track.album } } : {}),
    ...(track.genre ? { genre: track.genre } : {}),
    ...(track.duration ? { duration: `PT${Math.round(track.duration)}S` } : {}),
    ...(fileUrl ? {
      audio: {
        '@type': 'AudioObject',
        contentUrl: fileUrl,
        encodingFormat: track.file_format || 'audio/mpeg'
      }
    } : {}),
    ...(artworkUrl ? { image: artworkUrl } : {}),
    ...(track.lyrics ? { recordingOf: { '@type': 'MusicComposition', lyrics: { '@type': 'CreativeWork', text: track.lyrics } } } : {})
  };
}

// Groups a flat track list into MusicAlbum schemas keyed by `album` field.
export function getMusicAlbumSchemas(tracks = []) {
  const byAlbum = new Map();
  tracks.forEach((track) => {
    if (!track.album) return;
    if (!byAlbum.has(track.album)) {
      byAlbum.set(track.album, []);
    }
    byAlbum.get(track.album).push(track);
  });

  return Array.from(byAlbum.entries()).map(([albumName, albumTracks]) => ({
    '@type': 'MusicAlbum',
    '@id': `${SITE_URL}/#album-${encodeURIComponent(albumName)}`,
    name: albumName,
    byArtist: { '@id': `${SITE_URL}/#person-cesli-vane` },
    numTracks: albumTracks.length,
    track: albumTracks.map((t) => ({ '@type': 'MusicRecording', name: t.title }))
  }));
}

export function toJsonLdGraph(...nodes) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean)
  };
}
