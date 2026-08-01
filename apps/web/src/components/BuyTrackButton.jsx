import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PaymentMethodModal from './PaymentMethodModal.jsx';

const BuyTrackButton = ({ track, variant = 'default', className = '' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpen = (e) => {
    if (e) e.stopPropagation();
    setIsModalOpen(true);
  };

  const renderButton = () => {
    if (variant === 'player') {
      return (
        <button 
          onClick={handleOpen}
          className={`touch-target rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center sm:px-4 gap-1.5 shadow-sm ${className}`}
          aria-label="Support Artist - $1+"
          title="Support Artist - $1+"
        >
          <Heart className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" />
          <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
            Support $1+
          </span>
        </button>
      );
    }

    if (variant === 'outline') {
      return (
        <Button 
          variant="outline" 
          onClick={handleOpen}
          className={`touch-target rounded-full px-4 font-medium text-xs sm:text-sm ${className}`}
        >
          <Heart className="w-4 h-4 mr-1.5 shrink-0 text-primary" />
          Support $1+
        </Button>
      );
    }

    return (
      <Button 
        onClick={handleOpen}
        className={`touch-target rounded-full px-6 font-medium shadow-sm hover:shadow-md transition-all ${className}`}
      >
        <Heart className="w-4 h-4 mr-2 shrink-0" />
        Support Artist - $1+
      </Button>
    );
  };

  return (
    <>
      {renderButton()}
      <PaymentMethodModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        track={track} 
      />
    </>
  );
};

export default BuyTrackButton;