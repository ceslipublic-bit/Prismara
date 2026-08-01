import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PaymentMethodModal from './PaymentMethodModal.jsx';

const DonateButton = ({ variant = 'default', trackId = 'general', className = '' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Create a mock track object if only trackId is provided
  const track = trackId !== 'general' ? { id: trackId } : null;

  const handleOpen = (e) => {
    if (e) e.stopPropagation();
    setIsModalOpen(true);
  };

  const renderButton = () => {
    if (variant === 'player') {
      return (
        <button 
          onClick={handleOpen} 
          className={`touch-target flex items-center justify-center sm:px-4 rounded-full text-muted-foreground hover:bg-secondary hover:text-primary transition-colors ${className}`}
          aria-label="Support Artist"
          title="Support Artist"
        >
          <Heart className="w-5 h-5 sm:mr-1.5" />
          <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">Support $1+</span>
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
          <Heart className="w-4 h-4 mr-1.5 text-primary shrink-0" />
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

export default DonateButton;