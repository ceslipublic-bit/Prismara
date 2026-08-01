import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PaymentMethodModal from './PaymentMethodModal.jsx';

const RubricPaymentMenu = ({ track, className = '' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setIsModalOpen(true)}
        className={`touch-target rounded-full px-4 font-medium text-xs sm:text-sm border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all ${className}`}
      >
        <Heart className="w-4 h-4 mr-1.5 text-primary shrink-0" />
        Support Artist - $1+
      </Button>

      <PaymentMethodModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        track={track} 
      />
    </>
  );
};

export default RubricPaymentMenu;