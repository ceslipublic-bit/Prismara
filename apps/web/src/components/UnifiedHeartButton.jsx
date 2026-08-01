import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import UnifiedPaymentModal from './UnifiedPaymentModal.jsx';

const UnifiedHeartButton = ({ track, variant = 'default', className = '', onClick, size = 'default' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = (e) => {
    if (e) e.stopPropagation();
    if (onClick) {
      onClick(e);
    } else {
      setIsModalOpen(true);
    }
  };

  const renderButton = () => {
    if (variant === 'player') {
      return (
        <button
          onClick={handleClick}
          className={`unified-heart-btn player-variant ${className}`}
          aria-label="Support Artist"
          title="Support Artist"
        >
          <Heart className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" />
          <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">Support</span>
        </button>
      );
    }
    
    if (variant === 'outline') {
      return (
        <Button 
          variant="outline" 
          onClick={handleClick} 
          className={`unified-heart-btn outline-variant ${className}`}
        >
          <Heart className="w-4 h-4 mr-2 shrink-0" />
          Support
        </Button>
      );
    }
    
    if (variant === 'icon-only') {
      return (
        <button
          onClick={handleClick}
          className={`unified-heart-btn icon-only-variant ${className}`}
          aria-label="Support Artist"
          title="Support Artist"
        >
          <Heart className="w-5 h-5 shrink-0" />
        </button>
      );
    }

    return (
      <Button 
        onClick={handleClick} 
        className={`unified-heart-btn default-variant ${className}`}
      >
        <Heart className="w-4 h-4 mr-2 shrink-0" />
        Support
      </Button>
    );
  };

  return (
    <>
      {renderButton()}
      {!onClick && (
        <UnifiedPaymentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          track={track}
        />
      )}
    </>
  );
};

export default UnifiedHeartButton;