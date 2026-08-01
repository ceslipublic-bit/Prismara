import React, { useEffect } from 'react';
import { Heart } from 'lucide-react';

const AlbumArtworkOverlay = ({ onClick, onHeartClick }) => {
  useEffect(() => {
    console.log('AlbumArtworkOverlay mounted');
  }, []);

  useEffect(() => {
    console.log('AlbumArtworkOverlay props:', { onClick, onHeartClick });
  }, [onClick, onHeartClick]);

  // Support both prop names to ensure compatibility
  const clickHandler = onHeartClick || onClick;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Heart button clicked');
        console.log('Calling onHeartClick');
        
        try {
          if (clickHandler) {
            clickHandler(e);
          } else {
            console.warn('No click handler provided to AlbumArtworkOverlay');
          }
        } catch (error) {
          console.error('Error executing heart click handler:', error);
        }
      }}
      className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-background/80 backdrop-blur-md shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 active:scale-95 z-50 touch-target sm:opacity-0 opacity-100 cursor-pointer pointer-events-auto"
      aria-label="Support this release"
      title="Support this release"
    >
      <Heart className="w-6 h-6 text-primary fill-primary/20 pointer-events-none" />
    </button>
  );
};

export default AlbumArtworkOverlay;