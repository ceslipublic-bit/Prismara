import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShoppingCart, Music, ShieldCheck, Loader2, CreditCard, Wallet, Building, ExternalLink } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';
import apiServerClient from '@/lib/apiServerClient.js';
import { toast } from 'sonner';

const BuyTrackModal = ({ isOpen, onClose, track, trackDetails }) => {
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!track) return null;

  const price = 1.00; // Fixed to $1.00 USD
  const currency = 'USD';

  const handlePurchase = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }

    if (paymentMethod !== 'card') {
      toast.error('Only card payments via Stripe are supported at this moment.');
      return;
    }

    setIsProcessing(true);
    try {
      const origin = window.location.origin;
      const successUrl = `${origin}/success?session_id={CHECKOUT_SESSION_ID}&track_id=${track.id}&email=${encodeURIComponent(email)}`;
      const cancelUrl = `${origin}/cancel`;

      const response = await apiServerClient.fetch('/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 1, // $1.00 USD
          productName: track.title,
          successUrl,
          cancelUrl
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to initialize checkout');
      }

      const data = await response.json();
      
      if (data.url) {
        toast.info('Redirecting to secure Stripe checkout...');
        window.open(data.url, '_blank');
        onClose();
      } else {
        throw new Error('No checkout URL returned from server');
      }

    } catch (err) {
      console.error('Checkout error:', err);
      toast.error(err.message || 'Failed to initialize checkout. Please try again.');
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    setEmail('');
    setPaymentMethod('card');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border shadow-2xl">
        <DialogHeader className="text-left sm:text-center pt-2">
          <DialogTitle className="text-2xl font-serif flex items-center justify-center gap-2">
            <ShoppingCart className="w-6 h-6 text-primary" />
            Complete Purchase
          </DialogTitle>
          <DialogDescription>
            Securely purchase high-quality audio and support the artist.
          </DialogDescription>
        </DialogHeader>

        <div className="my-4 p-4 bg-muted/50 rounded-xl border border-border flex items-center gap-4">
          <div className="w-16 h-16 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground shrink-0 overflow-hidden">
            {track.artwork ? (
              <img src={pb.files.getUrl(track, track.artwork)} alt="Cover" className="w-full h-full object-cover" />
            ) : (
              <Music className="w-8 h-8" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-foreground truncate">{track.title}</h3>
            <p className="text-sm text-muted-foreground truncate">{track.artist || 'Unknown Artist'}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-2xl font-bold text-foreground">
              ${price.toFixed(2)}
            </div>
            <div className="text-xs font-medium text-muted-foreground uppercase">{currency}</div>
          </div>
        </div>

        <form onSubmit={handlePurchase} className="flex flex-col gap-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground">
              Email Address (for receipt & download link)
            </label>
            <Input 
              id="email"
              type="email" 
              placeholder="your@email.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 rounded-xl bg-background text-foreground border-input focus-visible:ring-primary"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground">Select Payment Method</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex flex-col items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5 text-primary' : 'border-border bg-card text-muted-foreground hover:border-primary/50'}`}
              >
                <CreditCard className="w-6 h-6" />
                <span className="text-xs font-medium">Card</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('paypal')}
                disabled
                className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border-2 border-border bg-card/50 text-muted-foreground/50 cursor-not-allowed"
                title="Coming soon"
              >
                <Wallet className="w-6 h-6" />
                <span className="text-xs font-medium">PayPal</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('crypto')}
                disabled
                className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border-2 border-border bg-card/50 text-muted-foreground/50 cursor-not-allowed"
                title="Coming soon"
              >
                <Building className="w-6 h-6" />
                <span className="text-xs font-medium">Crypto</span>
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border bg-background/50 text-sm text-muted-foreground text-center">
            You will be redirected to a secure Stripe checkout page to complete your payment.
          </div>

          <Button 
            type="submit"
            disabled={isProcessing}
            className="w-full py-6 text-lg rounded-xl font-semibold shadow-md hover:shadow-lg transition-all bg-primary text-primary-foreground"
          >
            {isProcessing ? (
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            ) : (
              <ExternalLink className="w-5 h-5 mr-2" />
            )}
            {isProcessing ? 'Connecting to Stripe...' : `Checkout $${price.toFixed(2)}`}
          </Button>

          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            <span>Payments processed securely by Stripe</span>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BuyTrackModal;