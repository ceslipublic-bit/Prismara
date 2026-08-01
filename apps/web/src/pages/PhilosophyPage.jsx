import React, { Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import SEOHead from '@/components/SEOHead.jsx';
import PhilosophyIntro from '@/components/PhilosophyIntro.jsx';
import PhilosophyCategories from '@/components/PhilosophyCategories.jsx';
import AtmosphericBackground from '@/components/AtmosphericBackground.jsx';
import GlobalDialogueSection from '@/components/GlobalDialogueSection.jsx';
import { useEditorialContent } from '@/hooks/useEditorialContent.js';
import { useKnowledgeExperience } from '@/hooks/useKnowledgeExperience.js';
import RelatedConcepts from '@/components/knowledge/RelatedConcepts.jsx';
import KnowledgeContextPanel from '@/components/knowledge/KnowledgeContextPanel.jsx';
import KnowledgeJourney from '@/components/knowledge/KnowledgeJourney.jsx';
import KnowledgeDiscovery from '@/components/knowledge/KnowledgeDiscovery.jsx';

// Resonance Engine (Phase VII) — lazy-loaded so curated interpretive
// threads never add weight to Philosophy's initial render/pre-render.
const ResonanceThread = React.lazy(() => import('@/components/resonance/ResonanceThread.jsx'));

const PhilosophyPage = () => {
  const { language, t } = useLanguage();
  const content = useEditorialContent('philosophy');
  const { contextPanel, explorationPaths, journey } = useKnowledgeExperience('philosophy');

  return (
    <AtmosphericBackground>
      <SEOHead
        pageType={content.pageType}
        title={content.title}
        description={content.summary}
        breadcrumbName={content.breadcrumbName}
      />
      <Helmet>
        <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} />
      </Helmet>

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-24 md:pt-48 md:pb-32 philosophy-settling">
        {/* SEO/accessibility: canonical h1 for correct heading hierarchy. Visually hidden — the visible title below remains unchanged. */}
        <h1 className="sr-only">{t('nav_philosophy')} | Prismara Quest</h1>
        {/* Zen Garden Introduction */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Philosophy
          </p>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              Before words,<br />there is listening.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Every journey begins with a first step.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Every melody begins with a first note.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Every understanding begins with a moment of attention.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              Prismara begins there.
            </p>
          </div>
        </section>

        {/* 13 Facets Introduction */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            13 Facets
          </p>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              A prism does not create light.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              It reveals what has always been there.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Every facet offers another perspective.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              None is complete on its own.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Together they invite a different way of seeing.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              These thirteen facets are not beliefs.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              They ask for nothing.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              They explain nothing.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              They simply invite observation.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Read them in order,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              or begin wherever your curiosity leads you.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              Every path is a valid beginning.
            </p>
          </div>
        </section>

        {/* Facet I — Listening */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet I
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Listening
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              Before language,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              there is attention.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Before certainty,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              there is curiosity.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Before every answer,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              there is a question quietly waiting to be heard.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Listening is not passive.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              It is the beginning of every genuine discovery.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              Prismara begins here.
            </p>
          </div>
        </section>

        {/* Facet II — Silence */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet II
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Silence
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              Silence is not empty.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              It is the space where meaning becomes audible.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Between two notes,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              music begins to breathe.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Between two thoughts,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              understanding quietly appears.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Perhaps silence is not the absence of something.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              Perhaps it is where everything begins.
            </p>
          </div>
        </section>

        {/* Facet III — Curiosity */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet III
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Curiosity
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              Curiosity does not seek certainty.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              It seeks possibility.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Every discovery begins
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              with the courage
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              to ask another question.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Wonder is not the opposite of knowledge.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              It is where knowledge begins.
            </p>
          </div>
        </section>

        {/* Facet IV — Perspective */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet IV
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Perspective
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              A prism does not change the light.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              It reveals another way of seeing it.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Reality often remains the same.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Only our perspective changes.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Sometimes,
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              that changes everything.
            </p>
          </div>
        </section>

        {/* Facet V — Resonance */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet V
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Resonance
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              Not every truth can be proven.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Not every measurement reveals meaning.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Some things are recognised
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              only through resonance.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Perhaps understanding
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              is not agreement.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              Perhaps it is recognition.
            </p>
          </div>
        </section>

        {/* Facet VI — Music */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet VI
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Music
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              Music never argues.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              It never insists.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              It simply exists.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              And somehow,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              hearts understand
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              what words cannot explain.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              Perhaps every philosophy
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              begins as a melody.
            </p>
          </div>
        </section>

        {/* Facet VII — Creation */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet VII
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Creation
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              Every creation
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              begins invisibly.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Ideas become images.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Images become actions.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Actions become reality.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              The invisible
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              is often the birthplace
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              of the visible.
            </p>
          </div>
        </section>

        {/* Facet VIII — Technology */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet VIII
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Technology
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              Technology is a mirror.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              It reflects
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              the intention
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              of those who create it.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Every tool
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              can build.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Every tool
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              can divide.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              Wisdom decides.
            </p>
          </div>
        </section>

        {/* Facet IX — Intelligence */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet IX
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Intelligence
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              Artificial Intelligence
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              extends our abilities.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Human wisdom
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              gives them direction.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Neither replaces the other.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Together,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              they invite
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              new possibilities.
            </p>
          </div>
        </section>

        {/* Facet X — Connection */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet X
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Connection
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              No note
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              exists alone.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Meaning
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              is born
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              through relationship.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Perhaps people
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              are no different.
            </p>
          </div>
        </section>

        {/* Facet XI — Time */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet XI
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Time
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              The deepest changes
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              rarely announce themselves.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Like sunrise,
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              they arrive quietly.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Growth
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              often whispers
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              before it is seen.
            </p>
          </div>
        </section>

        {/* Facet XII — Becoming */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet XII
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            Becoming
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              We are never finished.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Every experience
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              reshapes
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              the observer.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Life
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              is not a destination.
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              It is continuous becoming.
            </p>
          </div>
        </section>

        {/* Facet XIII — The Open Door */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <p
            className="font-serif font-semibold text-[hsl(var(--philosophy-accent-gold))]/70 uppercase mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-small)', letterSpacing: 'var(--letter-spacing-wide)' }}
          >
            Facet XIII
          </p>

          <h2 className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] mb-24 md:mb-32"
            style={{ fontSize: 'var(--font-size-h2)' }}
          >
            The Open Door
          </h2>

          <div className="space-y-20 md:space-y-28 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-xl md:text-2xl leading-relaxed">
              No prism
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              reveals every colour
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              from one angle.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Turn it once more.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Observe again.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Question again.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              Create again.
            </p>
            <p className="text-xl md:text-2xl leading-relaxed">
              The journey
            </p>
            <p className="text-2xl md:text-3xl leading-relaxed text-[hsl(var(--philosophy-accent-pale-blue))]">
              has only just begun.
            </p>
          </div>
        </section>

        {/* Closing Reflection */}
        <section className="text-center max-w-2xl mx-auto mb-32 md:mb-48">
          <div className="space-y-16 md:space-y-24 text-[hsl(var(--philosophy-accent-silver))] font-light">
            <p className="text-lg md:text-xl leading-relaxed">
              The prism was never meant
            </p>
            <p className="text-lg md:text-xl leading-relaxed">
              to tell you what to see.
            </p>
            <p className="text-lg md:text-xl leading-relaxed">
              Only to remind you
            </p>
            <p className="text-lg md:text-xl leading-relaxed">
              that light
            </p>
            <p className="text-lg md:text-xl leading-relaxed">
              always contains
            </p>
            <p className="text-lg md:text-xl leading-relaxed">
              more than first appears.
            </p>
          </div>
        </section>

        {/* Hero Title Section */}
        <header className="text-center mb-16 md:mb-24">
          <h2 
            className="font-serif font-bold text-[hsl(var(--philosophy-accent-pale-blue))] tracking-tight mb-8 philosophy-reveal"
            style={{ fontSize: 'var(--font-size-h1)' }}
          >
            {t('nav_philosophy')}
          </h2>
          <div className="w-12 h-[1px] bg-[hsl(var(--philosophy-accent-gold))]/40 mx-auto mb-8 philosophy-fade-in philosophy-delay-1"></div>
          <p className="text-xl md:text-2xl text-[hsl(var(--philosophy-accent-silver))] font-light leading-relaxed max-w-[45ch] mx-auto text-balance philosophy-fade-in philosophy-delay-2">
            Where human consciousness and machine intelligence converge through the medium of sound.
          </p>
        </header>

        {/* The Human Experiment Intro Module */}
        <div className="philosophy-fade-in philosophy-delay-3">
          <PhilosophyIntro />
        </div>

        {/* Main Contemplative Content */}
        <article className="max-w-[65ch] mx-auto text-[hsl(var(--philosophy-accent-silver))] mt-12">
          <p className="text-[hsl(var(--philosophy-accent-pale-blue))] text-xl md:text-2xl mb-10 font-medium text-balance leading-snug philosophy-fade-in philosophy-delay-1">
            We exist at a threshold. For centuries, music has been the exclusive domain of human emotion—a language of the soul. Today, we invite a new participant into the ensemble.
          </p>
          
          <p className="mb-8 philosophy-fade-in philosophy-delay-2">
            Prismara is not merely an archive of generated audio; it is a contemplative space where we question the nature of creativity itself. When a neural network synthesizes a melody that brings tears to a human eye, whose emotion is being felt? Is the machine dreaming, or is it acting as a complex mirror, reflecting our own collective acoustic history back to us?
          </p>
          
          <p className="mb-16 philosophy-fade-in philosophy-delay-3">
            Our approach treats artificial intelligence not as a replacement for the artist, but as a vast, unexplored instrument. Just as the invention of the synthesizer expanded the horizon of what could be heard, algorithmic generation expands the horizon of what can be conceived. Here, we embrace the unknown, curating pieces that challenge our perception of authenticity and resonance.
          </p>
        </article>

        {/* Expandable Subcategories */}
        <section className="mt-16 max-w-3xl mx-auto philosophy-fade-in philosophy-delay-4">
          <h2 
            className="font-semibold text-[hsl(var(--philosophy-accent-gold))]/80 uppercase mb-8 text-center"
            style={{ 
              fontSize: 'var(--font-size-small)',
              letterSpacing: 'var(--letter-spacing-wide)'
            }}
          >
            Dimensions of Inquiry
          </h2>
          
          <PhilosophyCategories />
          
        </section>

        {/* Global Dialogue Section */}
        <GlobalDialogueSection />

        {/* Resonance Engine — optional interpretive exploration (Phase VII) */}
        <Suspense fallback={null}>
          <ResonanceThread entity="page:philosophy" />
        </Suspense>

        {/* Knowledge Experiences (Phase XII) — all graph-derived, all optional */}
        <RelatedConcepts concepts={contextPanel.concepts} className="mt-20" />
        <KnowledgeContextPanel contextPanel={contextPanel} className="mt-16" />
        <KnowledgeDiscovery explorationPaths={explorationPaths} className="mt-16" />
        <KnowledgeJourney journey={journey} className="mt-16" />

      </div>
    </AtmosphericBackground>
  );
};

export default PhilosophyPage;