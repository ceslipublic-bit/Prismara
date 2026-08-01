import React from 'react';
import { motion } from 'framer-motion';
import SEOHead from '@/components/SEOHead.jsx';
import SplashArtButton from '@/components/SplashArtButton.jsx';
import { useEditorialContent } from '@/hooks/useEditorialContent.js';

const OurMissionPage = () => {
  const content = useEditorialContent('our-mission');
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        pageType={content.pageType}
        title={content.title}
        description={content.summary}
        breadcrumbName={content.breadcrumbName}
      />
      
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden border-b border-border/50">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-6">
              Our Purpose
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-foreground mb-8 leading-tight text-balance">
              Transforming Emotion Into Universal Sound
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light text-balance mx-auto">
              Prismara Quest is dedicated to exploring the intersection of music, philosophy, culture, arts, and science. We believe music is a universal language that connects humanity across all boundaries.
            </p>
          </motion.div>
        </div>
        
        {/* Subtle background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      </section>

      {/* Core Mission Statement */}
      <section className="py-24 md:py-32 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="prose prose-lg dark:prose-invert prose-headings:font-serif prose-headings:text-foreground prose-p:text-muted-foreground"
          >
            <h2 className="text-3xl md:text-4xl text-center mb-12">The Brand Story</h2>
            
            <p>
              Our journey began with a simple question: What happens when human intention meets algorithmic harmony? At Prismara, we recognized that the most profound musical experiences are born from deep emotional narratives. Technology, in our view, should never replace the artist; rather, it should act as a luminous mirror that refracts and expands human perception.
            </p>
            
            <p>
              We established this platform not just as a tool, but as a creative sanctuary. A place where composers, dreamers, and philosophers can bring their raw ideas and collaborate with advanced intelligence to synthesize entirely new sonic realities.
            </p>

            <blockquote className="border-l-2 border-primary pl-6 my-12 italic text-2xl text-foreground font-serif">
              "Our mission is to curate, celebrate, and share transformative musical experiences that inspire growth, understanding, and connection."
            </blockquote>

            <h3 className="text-2xl md:text-3xl mt-16 mb-6">Our Core Values</h3>
            
            <div className="space-y-8 mt-8">
              <div>
                <h4 className="text-xl font-medium text-foreground mb-2">Artist-First Collaboration</h4>
                <p>We build tools that empower the creator, ensuring that the human soul remains at the center of every composition.</p>
              </div>
              
              <div>
                <h4 className="text-xl font-medium text-foreground mb-2">Unbounded Exploration</h4>
                <p>By blending distinct rubrics—Philosophy, Culture, Arts, and Science—we encourage artists to draw inspiration from the entirety of human knowledge.</p>
              </div>
              
              <div>
                <h4 className="text-xl font-medium text-foreground mb-2">Universal Connection</h4>
                <p>We actively curate a library of works that transcend borders, believing firmly that music is the ultimate unifying force in a fragmented world.</p>
              </div>
            </div>

            <div className="mt-16 flex justify-center">
              <SplashArtButton 
                href="/"
                label="Explore the Archive" 
                variant="primary" 
                splashColor="purple"
                size="lg"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default OurMissionPage;