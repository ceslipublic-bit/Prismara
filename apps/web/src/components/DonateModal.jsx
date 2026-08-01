import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heart, HeartHandshake } from 'lucide-react';

const DonateModal = ({ isOpen, onClose, onPaymentOpen, track, trackDetails }) => {
  const [selectedAmount, setSelectedAmount] = useState('5');
  const [customAmount, setCustomAmount] = useState('');
  
  if (!track) return null;

  const presetAmounts = ['1', '5', '10', '25'];

  const handleDonate = () => {
    let finalAmount = selectedAmount === 'custom' ? parseFloat(customAmount) : parseFloat(selectedAmount);
    
    if (isNaN(finalAmount) || finalAmount < 0.5) {
      finalAmount = 1.00; // Fallback minimum
    }

    onClose();
    if (onPaymentOpen) {
      onPaymentOpen({
        type: 'donation',
        item: {
          id: track.id,
          title: track.title,
          artist: track.artist,
          amount: finalAmount,
          currency: trackDetails?.currency || 'USD'
        }
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] mobile-slide-modal">
        <DialogHeader className="text-left sm:text-center pt-2">
          <DialogTitle className="text-2xl font-serif flex items-center gap-2 sm:justify-center">
            <HeartHandshake className="w-6 h-6 text-primary" />
            Support the Artist
          </DialogTitle>
          <DialogDescription>
            Your contribution keeps the music playing and supports future creations.
          </DialogDescription>
        </DialogHeader>

        <div className="my-6 space-y-5">
          <div className="p-4 bg-muted/30 rounded-xl border border-border/50 text-center">
            <p className="text-sm font-medium mb-1 text-muted-foreground">Donating to</p>
            <h3 className="font-bold text-foreground">{track.title}</h3>
            <p className="text-sm text-muted-foreground">{track.artist || 'Unknown Artist'}</p>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Select Amount</label>
            <div className="grid grid-cols-4 gap-2">
              {presetAmounts.map((amt) => (
                <Button
                  key={amt}
                  type="button"
                  variant={selectedAmount === amt ? 'default' : 'outline'}
                  onClick={() => {
                    setSelectedAmount(amt);
                    setCustomAmount('');
                  }}
                  className={`rounded-xl font-semibold ${selectedAmount === amt ? 'shadow-md ring-2 ring-primary ring-offset-2 ring-offset-background' : ''}`}
                >
                  ${amt}
                </Button>
              ))}
            </div>
            
            <div className="pt-2">
              <div 
                className={`relative rounded-xl border transition-all ${selectedAmount === 'custom' ? 'border-primary ring-1 ring-primary' : 'border-input hover:border-border'}`}
                onClick={() => setSelectedAmount('custom')}
              >
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-muted-foreground font-medium">$</span>
                </div>
                <Input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Custom amount"
                  className="pl-8 rounded-xl border-none focus-visible:ring-0 bg-transparent h-12 text-base font-medium text-foreground placeholder:text-muted-foreground"
                  value={customAmount}
                  onChange={(e) => {
                    setSelectedAmount('custom');
                    setCustomAmount(e.target.value);
                  }}
                  onFocus={() => setSelectedAmount('custom')}
                />
              </div>
            </div>
          </div>
        </div>

        <Button 
          onClick={handleDonate} 
          className="w-full py-6 text-lg rounded-xl font-semibold shadow-md hover:shadow-lg transition-all"
        >
          <Heart className="w-5 h-5 mr-2 fill-current" />
          Donate ${(selectedAmount === 'custom' ? (parseFloat(customAmount) || 0) : parseFloat(selectedAmount)).toFixed(2)}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default DonateModal;