import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Send, ArrowLeft, Copy, CheckCircle2 } from 'lucide-react';
import DonationAmountSelector from './DonationAmountSelector.jsx';
import PaymentMethodTabs from './PaymentMethodTabs.jsx';
import DownloadSuccess from './DownloadSuccess.jsx';
import { CRYPTO_WALLETS } from '@/constants/cryptoWallets.js';
import SafeScanVerification from './SafeScanVerification.jsx';
import { QRCodeSVG } from 'qrcode.react';
import apiServerClient from '@/lib/apiServerClient.js';
import pb from '@/lib/pocketbaseClient.js';
import { toast } from 'sonner';
import { useIsMobile } from '@/hooks/use-mobile.jsx';

const SupportModal = ({ isOpen, onClose, track }) => {
  const isMobile = useIsMobile();
  const [amount, setAmount] = useState('5');
  const [activeTab, setActiveTab] = useState('card');
  const [step, setStep] = useState(1); // 1: Main, 2: Crypto Details, 3: Success
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [isStripeLoading, setIsStripeLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleOpenChange = (open) => {
    console.log('SupportModal onOpenChange called with:', open);
    if (!open) {
      console.log('Modal state updated to:', false);
      // Immediate synchronous cleanup just in case
      document.body.style.pointerEvents = '';
      document.body.removeAttribute('data-scroll-locked');
      document.body.style.overflow = '';
      onClose();
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setAmount('5');
      setActiveTab('card');
      setSelectedCrypto(null);
      setEmail('');
    }
  }, [isOpen]);

  // CRITICAL BUG FIX: Aggressive cleanup of body scroll locks to prevent UI freezing
  useEffect(() => {
    const releaseScrollLocks = () => {
      document.body.style.pointerEvents = '';
      document.body.removeAttribute('data-scroll-locked');
      document.body.style.overflow = '';
    };

    if (isOpen) {
      console.log('SupportModal opened: locking body scroll');
    } else {
      console.log('SupportModal closed: releasing body scroll');
      releaseScrollLocks();
      // Radix UI sometimes reapplies locks during exit animations, so we clear them again
      const timeoutId = setTimeout(releaseScrollLocks, 300);
      return () => clearTimeout(timeoutId);
    }

    return () => {
      releaseScrollLocks();
    };
  }, [isOpen]);

  const handleStripeCheckout = async () => {
    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount < 1) {
      toast.error('Minimum amount is $1.00');
      return;
    }

    setIsStripeLoading(true);
    try {
      const response = await apiServerClient.fetch('/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: numAmount,
          productName: track ? `${track.title} by ${track.artist}` : 'Artist Support',
          successUrl: `${window.location.origin}/success?session_id={CHECKOUT_SESSION_ID}${track ? `&track_id=${track.id}` : ''}`,
          cancelUrl: `${window.location.origin}/cancel`
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to initiate checkout');
      }

      const data = await response.json();
      if (data.url) {
        window.open(data.url, '_blank');
        handleOpenChange(false);
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (error) {
      console.error('Stripe checkout error:', error);
      toast.error(error.message || 'Could not start checkout process');
    } finally {
      setIsStripeLoading(false);
    }
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Address copied to clipboard');
    } catch (err) {
      toast.error('Failed to copy address');
    }
  };

  const handleConfirmCrypto = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter an email for the receipt');
      return;
    }

    setIsSubmitting(true);
    try {
      await pb.collection('donations').create({
        track_id: track?.id || 'general',
        email: email,
        amount: parseFloat(amount),
        currency: 'USD',
        crypto_type: selectedCrypto.id,
        wallet_address: selectedCrypto.address,
        payment_method: 'crypto',
        payment_status: 'completed'
      }, { $autoCancel: false });
      
      setStep(3);
    } catch (error) {
      console.error('Donation logging failed:', error);
      toast.error('Failed to log donation. You can still send funds to the address.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const cryptoOptions = Object.values(CRYPTO_WALLETS);

  const stripeContent = (
    <div className="space-y-4">
      <Button 
        onClick={handleStripeCheckout}
        disabled={isStripeLoading || Number(amount) < 1}
        className="touch-target w-full py-6 text-base rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-md transition-all"
      >
        {isStripeLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : null}
        Pay ${amount || '0'} with Card
      </Button>
      <p className="text-xs text-center text-muted-foreground">
        Secure payment processed by Stripe.
      </p>
    </div>
  );

  const cryptoContent = (
    <div className="grid grid-cols-2 gap-3">
      {cryptoOptions.map((crypto) => (
        <button
          key={crypto.id}
          onClick={() => {
            setSelectedCrypto(crypto);
            setStep(2);
          }}
          className="touch-target flex flex-col items-center justify-center p-4 rounded-xl border border-border/50 bg-background hover:bg-secondary transition-all group"
        >
          <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${crypto.bg} ${crypto.color}`}>
            <span className="font-bold text-sm">{crypto.symbol}</span>
          </div>
          <div className="font-semibold text-foreground text-sm">{crypto.name}</div>
        </button>
      ))}
    </div>
  );

  const renderContent = () => {
    if (step === 1) {
      return (
        <div className="space-y-6">
          <div className="bg-secondary/30 p-4 sm:p-6 rounded-2xl border border-border/50">
            <DonationAmountSelector amount={amount} setAmount={setAmount} />
          </div>
          <PaymentMethodTabs 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
            stripeContent={stripeContent}
            cryptoContent={cryptoContent}
          />
          {/* Fallback close handler button */}
          <Button 
            onClick={() => handleOpenChange(false)} 
            variant="ghost" 
            className="w-full text-muted-foreground hover:text-foreground"
          >
            Cancel
          </Button>
        </div>
      );
    }

    if (step === 2 && selectedCrypto) {
      return (
        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setStep(1)} className="touch-target p-2 -ml-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-serif m-0">Send {selectedCrypto.name}</h3>
          </div>

          <div className="flex flex-col items-center justify-center p-4 bg-secondary/20 rounded-2xl border border-border/50">
            <div className="bg-white p-3 rounded-xl shadow-sm mb-4">
              {selectedCrypto.qrImage ? (
                <img src={selectedCrypto.qrImage} alt={`${selectedCrypto.name} QR Code`} className="w-32 h-32 object-contain" />
              ) : (
                <QRCodeSVG value={selectedCrypto.address} size={128} level="H" />
              )}
            </div>
            
            <div className="w-full space-y-2 text-center">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Network: {selectedCrypto.network}</span>
              <div className="flex items-center gap-2 bg-background p-2 rounded-xl border border-border/50 w-full">
                <p className="text-xs font-mono text-foreground truncate flex-1 pl-2">{selectedCrypto.address}</p>
                <button 
                  onClick={() => handleCopy(selectedCrypto.address)}
                  className="touch-target bg-secondary text-secondary-foreground rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors shrink-0 px-3"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleConfirmCrypto} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="receipt-email" className="text-sm font-medium text-foreground">Email (for receipt & download)</label>
              <Input 
                id="receipt-email"
                name="receiptEmail"
                type="email" 
                required 
                placeholder="your@email.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="touch-target rounded-xl bg-background border-border text-foreground"
              />
            </div>

            <SafeScanVerification crypto={selectedCrypto} />

            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => handleOpenChange(false)}
                className="touch-target flex-1 rounded-xl shadow-sm"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="touch-target flex-[2] rounded-xl text-base font-semibold shadow-md"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Processing...</>
                ) : (
                  <><Send className="w-5 h-5 mr-2" /> I Have Sent ${amount}</>
                )}
              </Button>
            </div>
          </form>
        </div>
      );
    }

    if (step === 3) {
      return <DownloadSuccess track={track} amount={amount} onClose={() => handleOpenChange(false)} />;
    }

    return null;
  };

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={handleOpenChange}>
        <DrawerContent className="bg-card border-t border-border/50 z-[150] pointer-events-auto">
          <div className="mx-auto w-full max-w-md p-4 pb-8">
            {step === 1 && (
              <DrawerHeader className="text-left px-0">
                <DrawerTitle className="text-2xl font-serif">Support this release</DrawerTitle>
                <DrawerDescription>
                  {track ? `Support ${track.artist} and download "${track.title}"` : 'Your contribution directly empowers the creator.'}
                </DrawerDescription>
              </DrawerHeader>
            )}
            {renderContent()}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-6 bg-card border-border/50 shadow-2xl rounded-2xl z-[150] pointer-events-auto">
        <style>{`
          .fixed.inset-0.z-50 {
            z-index: 140 !important;
          }
        `}</style>
        {step === 1 && (
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif">Support this release</DialogTitle>
            <DialogDescription>
              {track ? `Support ${track.artist} and download "${track.title}"` : 'Your contribution directly empowers the creator.'}
            </DialogDescription>
          </DialogHeader>
        )}
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
};

export default SupportModal;