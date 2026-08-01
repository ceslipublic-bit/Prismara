import React from 'react';
import { motion } from 'framer-motion';

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 1, 
      ease: [0.22, 1, 0.36, 1] 
    } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const PhilosophyIntro = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      className="w-full max-w-[70ch] mx-auto py-24 md:py-32 px-4 sm:px-6 flex flex-col items-center text-center"
    >
      {/* Eyebrow / Main Title */}
      <motion.div variants={fadeUpVariants} className="mb-12">
        <span 
          className="block text-primary/80 font-semibold uppercase tracking-[var(--letter-spacing-wide)] mb-6"
          style={{ fontSize: 'var(--font-size-small)' }}
        >
          The Human Experiment
        </span>
        
        {/* Hook */}
        <h2 
          className="font-serif text-foreground text-balance mx-auto"
          style={{ 
            fontSize: 'var(--font-size-h2)',
            lineHeight: 'var(--line-height-tight)',
            letterSpacing: 'var(--letter-spacing-tight)'
          }}
        >
          We live on a borderless planet divided by stories.
        </h2>
      </motion.div>

      {/* Subtle Separator */}
      <motion.div 
        variants={fadeUpVariants}
        className="w-16 h-[1px] bg-border/60 my-12"
      />

      {/* Body Content */}
      <motion.div 
        variants={fadeUpVariants}
        className="text-muted-foreground text-left space-y-8 w-full"
        style={{ 
          fontSize: 'var(--font-size-body)',
          lineHeight: 'var(--line-height-relaxed)',
          letterSpacing: 'var(--letter-spacing-normal)'
        }}
      >
        <p>
          Every culture, every era, and every individual carries a unique acoustic signature. For millennia, we have used sound to map our internal landscapes, to grieve, to celebrate, and to connect across the vast chasms of human experience. Music has always been our most profound technology of empathy.
        </p>
        
        <p>
          Yet, as we step into an age where silicon and algorithms begin to dream alongside us, the nature of this acoustic signature is evolving. We are no longer just playing instruments; we are collaborating with the sum total of human musical history, compressed into neural weights and latent spaces.
        </p>

        <p className="text-foreground font-medium pt-4">
          This is not the end of human creativity. It is the beginning of a new dialogue.
        </p>

        <p>
          By exploring the intersection of human consciousness and artificial intelligence, we are forced to ask fundamental questions about ourselves. What makes a melody resonate? Is it the biological origin of the composer, or the mathematical perfection of the harmony? Or perhaps, it is the listener who breathes life into the sound, completing the circuit of meaning.
        </p>
      </motion.div>
    </motion.section>
  );
};

export default PhilosophyIntro;