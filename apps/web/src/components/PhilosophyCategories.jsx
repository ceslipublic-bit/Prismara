import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const categories = [
  {
    id: 'humanity',
    title: 'Humanity & Consciousness',
    content: 'Exploring the metaphysical implications of artificial creativity. Does art require intent? We delve into the definitions of authorship, originality, and the ghost in the machine. As algorithms learn to emulate human sorrow and joy, we must ask if emotion is a biological exclusive, or a mathematical pattern waiting to be unlocked.'
  },
  {
    id: 'borders',
    title: 'Borders & Belonging',
    content: 'An inquiry into the artificial lines drawn across our planet. How does sound transcend physical and political boundaries? We examine the concept of global citizenship and the ways in which shared acoustic experiences can dismantle the psychological walls that separate us.'
  },
  {
    id: 'technology',
    title: 'Technology & Awareness',
    content: 'The mirror of the machine. As we build increasingly complex neural networks, we are forced to confront our own cognitive architectures. This module explores how our relationship with technology shapes our self-awareness and alters our perception of reality.'
  },
  {
    id: 'music',
    title: 'Music as Human Language',
    content: 'Before written word, there was rhythm and melody. We investigate the evolutionary biology of music, its role in early human survival, and how it remains the most universal and profound technology of empathy we possess.'
  },
  {
    id: 'cooperation',
    title: 'Future Cooperation',
    content: 'Moving beyond zero-sum paradigms. What does a collaborative future look like when human intuition is paired with machine processing? We explore frameworks for symbiotic creation, where AI acts not as a replacement, but as an amplifier for human potential.'
  },
  {
    id: 'planetary',
    title: 'Planetary Identity',
    content: 'Shifting our perspective from the local to the orbital. By recognizing our shared existence on a fragile, borderless sphere, we can begin to cultivate a planetary identity—one that prioritizes ecological harmony and collective well-being over fractured tribalism.'
  },
  {
    id: 'psychology',
    title: 'The Psychology of Division',
    content: 'Understanding the roots of conflict. We dissect the cognitive biases, historical narratives, and fear-based mechanisms that drive human division. By bringing these subconscious patterns into the light, we can begin the work of conscious integration.'
  },
  {
    id: 'architecture',
    title: 'The Architecture of Peace',
    content: 'Peace is not merely the absence of war; it is an active, structural design. This module explores the systems, environments, and cultural practices required to build sustainable harmony, using acoustic ecology as a blueprint for societal balance.'
  }
];

const CategoryItem = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <motion.div 
      layout
      className={`border border-border/40 rounded-2xl backdrop-blur-sm transition-colors duration-500 overflow-hidden ${
        isOpen ? 'bg-card/60 shadow-sm' : 'bg-card/30 hover:bg-card/40'
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        className="flex items-center justify-between px-6 sm:px-8 py-6 cursor-pointer select-none group outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl"
      >
        <h3 className="text-xl md:text-2xl font-serif font-medium text-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }} 
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0 ml-4 flex items-center justify-center w-8 h-8 rounded-full bg-secondary/50 group-hover:bg-secondary transition-colors"
        >
          <ChevronDown className="w-4 h-4 text-foreground" />
        </motion.div>
      </div>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div 
              className="px-6 sm:px-8 pb-8 text-muted-foreground"
              style={{ 
                fontSize: 'var(--font-size-body)',
                lineHeight: 'var(--line-height-relaxed)',
                letterSpacing: 'var(--letter-spacing-normal)'
              }}
            >
              <div className="w-12 h-[1px] bg-border/60 mb-6"></div>
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const PhilosophyCategories = () => {
  return (
    <div className="w-full space-y-4">
      {categories.map((category) => (
        <CategoryItem 
          key={category.id} 
          title={category.title} 
          content={category.content} 
        />
      ))}
    </div>
  );
};

export default PhilosophyCategories;