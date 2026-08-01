import React from 'react';
import { motion } from 'framer-motion';
import ProductsList from '@/components/ProductsList.jsx';

const StorePage = () => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-24"
      >
        <span className="editorial-caption text-primary block mb-6">The Collection</span>
        <h1 className="editorial-headline text-foreground mb-6">Artifacts</h1>
        <p className="prose-passage text-muted-foreground mb-12">
          Tangible fragments of the spectrum. Curated objects that carry the resonance of Prismara into the physical world.
        </p>
        <div className="w-px h-16 bg-gradient-to-b from-primary/60 to-transparent mx-auto" />
      </motion.div>
      
      <ProductsList />
    </div>
  );
};

export default StorePage;