import React from 'react';
import { motion } from 'framer-motion';

const questions = [
  "What does it mean to truly listen?",
  "Can technology bridge what ideology divides?",
  "What would peace require of us?",
  "How do we honor both individual and collective identity?",
  "What conversations are we afraid to have?",
  "Where does belonging begin?",
  "What would a truly global consciousness look like?"
];

const prompts = [
  "Reflect on a moment when you felt truly understood",
  "Consider what you would teach the next generation about connection",
  "Imagine a world where understanding precedes judgment",
  "Think about the role music plays in your own sense of belonging",
  "Explore what \"home\" means beyond geography",
  "Consider how your perspective has shifted through dialogue"
];

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const GlobalDialogueSection = () => {
  return (
    <section className="w-full py-24 md:py-32 mt-16 border-t border-[hsl(var(--philosophy-accent-silver))]/10 relative z-10">
      
      {/* Section Header */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariants}
        className="text-center mb-20 md:mb-32"
      >
        <h2 
          className="font-serif font-medium text-[hsl(var(--philosophy-accent-pale-blue))] tracking-tight mb-6 text-balance"
          style={{ fontSize: 'var(--font-size-h2)' }}
        >
          The Conversation Has Already Begun
        </h2>
        <div className="w-16 h-[1px] bg-[hsl(var(--philosophy-accent-gold))]/40 mx-auto mb-8"></div>
        <p className="text-lg md:text-xl text-[hsl(var(--philosophy-accent-silver))] font-light max-w-[50ch] mx-auto text-balance">
          We invite you to pause, reflect, and prepare to add your voice to a growing chorus of global perspectives.
        </p>
      </motion.div>

      {/* Philosophical Questions - Flowing Typography Layout */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-3xl mx-auto mb-32 space-y-12 md:space-y-16 px-4"
      >
        <motion.h3 variants={fadeUpVariants} className="text-sm font-semibold text-[hsl(var(--philosophy-accent-gold))]/80 uppercase tracking-widest text-center mb-12">
          Questions for the Collective
        </motion.h3>
        
        {questions.map((question, index) => (
          <motion.div 
            key={index}
            variants={fadeUpVariants}
            className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
          >
            <p className="font-serif text-xl md:text-3xl text-[hsl(var(--philosophy-accent-pale-blue))] max-w-[25ch] leading-snug text-balance">
              "{question}"
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Reflection Prompts - Elegant Staggered Grid */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-5xl mx-auto mb-32 px-4"
      >
        <motion.h3 variants={fadeUpVariants} className="text-sm font-semibold text-[hsl(var(--philosophy-accent-gold))]/80 uppercase tracking-widest text-center mb-16">
          Personal Reflections
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {prompts.map((prompt, index) => (
            <motion.div 
              key={index}
              variants={fadeUpVariants}
              className="p-8 md:p-10 rounded-2xl bg-white/5 dark:bg-black/10 backdrop-blur-sm border border-[hsl(var(--philosophy-accent-silver))]/10 hover:bg-white/10 dark:hover:bg-black/20 transition-colors duration-500"
            >
              <div className="w-8 h-[1px] bg-[hsl(var(--philosophy-accent-gold))]/40 mb-6"></div>
              <p className="text-lg text-[hsl(var(--philosophy-accent-silver))] leading-relaxed">
                {prompt}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Future Interactive Modules Containers */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeUpVariants}
        className="max-w-4xl mx-auto px-4"
      >
        <div className="py-16 border border-dashed border-[hsl(var(--philosophy-accent-silver))]/20 rounded-3xl flex flex-col items-center justify-center text-center bg-black/5 backdrop-blur-sm opacity-60">
          <span className="text-[hsl(var(--philosophy-accent-gold))]/60 text-sm uppercase tracking-widest mb-4 font-medium">
            Future Integration
          </span>
          <p className="text-[hsl(var(--philosophy-accent-silver))] max-w-[40ch] text-balance">
            Interactive dialogue modules, global response visualizations, and community contribution features will be integrated here.
          </p>
          
          {/* Semantic containers for future use */}
          <div id="global-dialogue-visualization-container" className="hidden" aria-hidden="true">
            {/* Future: D3/Three.js visualization of global responses */}
          </div>
          <div id="dialogue-contribution-form-container" className="hidden" aria-hidden="true">
            {/* Future: Form for users to submit their reflections */}
          </div>
          <div id="community-responses-feed-container" className="hidden" aria-hidden="true">
            {/* Future: Feed of curated community responses */}
          </div>
        </div>
      </motion.div>

    </section>
  );
};

export default GlobalDialogueSection;