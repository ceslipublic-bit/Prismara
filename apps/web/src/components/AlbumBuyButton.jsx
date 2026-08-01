import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';

const AlbumBuyButton = ({ 
  trackId, 
  trackPrice = 1.00, 
  currency = 'USD', 
  trackTitle, 
  onBuyClick, 
  children, 
  className 
}) => {
  const handleBuy = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (onBuyClick) {
      onBuyClick(trackId, trackPrice);
    }
  };

  return (
    <div className={cn("album-artwork-container", className)}>
      {children}
      <div className="album-buy-overlay">
        <button
          onClick={handleBuy}
          className="album-buy-button"
          aria-label={`Buy ${trackTitle} for $${Number(trackPrice).toFixed(2)}`}
          type="button"
        >
          <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>${Number(trackPrice).toFixed(2)}</span>
        </button>
      </div>
    </div>
  );
};

export default AlbumBuyButton;