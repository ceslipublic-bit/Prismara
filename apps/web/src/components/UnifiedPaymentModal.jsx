import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heart, CreditCard, Bitcoin, Loader2, ArrowLeft, Copy, CheckCircle2, Send, Download } from 'lucide-react';
import DonationAmountSelector from './DonationAmountSelector.jsx';
import { CRYPTO_WALLETS } from '@/constants/cryptoWallets.js';
import SafeScanVerification from './SafeScanVerification.jsx';
import { QRCodeSVG } from 'qrcode.react';
import apiServerClient from '@/lib/apiServerClient.js';
import pb from '@/lib/pocketbaseClient.js';
import { downloadTrack } from '@/utils/downloadTrack.js';
import { toast } from 'sonner';

const UnifiedPaymentModal = ({ isOpen, onClose, track }) => {
  const [amount, setAmount] = useState('1');
  const [step, setStep] = useState(1); // 1: Method/Amount, 2: Crypto Select, 3: Crypto Details, 4: Success
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [isStripeLoading, setIsStripeLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleOpenChange = (open) => {
    console.log('UnifiedPaymentModal onOpenChange called with:', open);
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
      setAmount('1');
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
      console.log('UnifiedPaymentModal opened: locking body scroll');
    } else {
      console.log('UnifiedPaymentModal closed: releasing body scroll');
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
      
      setStep(4);
    } catch (error) {
      console.error('Donation logging failed:', error);
      toast.error('Failed to log donation. You can still send funds to the address.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownload = async () => {
    console.log('[UnifiedPaymentModal] handleDownload initiated');
    if (!track) {
      console.warn('[UnifiedPaymentModal] No track found to download');
      return;
    }
    setIsDownloading(true);
    try {
      console.log('[UnifiedPaymentModal] Calling downloadTrack utility');
      await downloadTrack(track);
      console.log('[UnifiedPaymentModal] downloadTrack utility completed');
      toast.success('Download started successfully!');
    } catch (err) {
      console.error('[UnifiedPaymentModal] Download failed:', err);
      toast.error('Failed to download track. Please try again.');
    } finally {
      setIsDownloading(false);
      console.log('[UnifiedPaymentModal] Resetting download state');
    }
  };

  const cryptoOptions = Object.values(CRYPTO_WALLETS);

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="mobile-modal-content p-0 overflow-y-auto overflow-x-hidden bg-card border-border/50 shadow-2xl custom-scrollbar z-[150] pointer-events-auto">
        <style>{`
          .fixed.inset-0.z-50 {
            z-index: 140 !important;
          }
        `}</style>
        <div className="p-4 sm:p-6 md:p-8">
          
          {/* STEP 1: Amount & Method */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in zoom-in-95 duration-200">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 ring-4 ring-primary/5">
                  <Heart className="w-7 h-7" />
                </div>
                <DialogTitle className="text-2xl sm:text-3xl font-serif tracking-tight">Support the Artist</DialogTitle>
                <DialogDescription className="text-base">
                  {track ? `Support ${track.artist} and download "${track.title}"` : 'Your contribution directly empowers the creator.'}
                </DialogDescription>
              </div>

              <div className="bg-secondary/40 p-5 sm:p-6 rounded-2xl border border-border/50">
                <DonationAmountSelector amount={amount} setAmount={setAmount} />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:gap-4">
                <Button 
                  onClick={handleStripeCheckout}
                  disabled={isStripeLoading || Number(amount) < 1}
                  className="touch-target w-full py-6 sm:py-7 text-base sm:text-lg rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all group"
                >
                  {isStripeLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <CreditCard className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />}
                  Support with Card - ${amount || '1'}+
                </Button>
                
                <Button 
                  onClick={() => setStep(2)}
                  disabled={Number(amount) < 1}
                  variant="outline"
                  className="touch-target w-full py-6 sm:py-7 text-base sm:text-lg rounded-xl border-border/60 hover:bg-secondary shadow-sm group"
                >
                  <Bitcoin className="w-5 h-5 mr-2 text-foreground group-hover:scale-110 transition-transform" />
                  Support with Crypto
                </Button>
                
                {/* Fallback close button */}
                <Button 
                  onClick={() => handleOpenChange(false)} 
                  variant="ghost" 
                  className="w-full text-muted-foreground hover:text-foreground mt-2"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Crypto Selection */}
          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-4">
                <button onClick={() => setStep(1)} className="touch-target p-2 -ml-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <DialogTitle className="text-xl font-serif m-0">Select Cryptocurrency</DialogTitle>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {cryptoOptions.map((crypto) => (
                  <button
                    key={crypto.id}
                    onClick={() => {
                      setSelectedCrypto(crypto);
                      setStep(3);
                    }}
                    className="touch-target flex flex-row sm:flex-col items-center justify-start sm:justify-center p-4 sm:p-6 rounded-2xl border border-border/50 bg-background hover:bg-secondary transition-all group hover:scale-[1.02] hover:shadow-md"
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full flex items-center justify-center mr-4 sm:mr-0 sm:mb-3 ${crypto.bg} ${crypto.color} group-hover:scale-110 transition-transform`}>
                      <Bitcoin className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="text-left sm:text-center">
                      <div className="font-semibold text-foreground text-sm sm:text-base">{crypto.name}</div>
                      <div className="text-xs text-muted-foreground">{crypto.symbol}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Crypto Details */}
          {step === 3 && selectedCrypto && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-2">
                <button onClick={() => setStep(2)} className="touch-target p-2 -ml-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <DialogTitle className="text-xl font-serif m-0">Send {selectedCrypto.name}</DialogTitle>
              </div>

              <div className="flex flex-col items-center justify-center p-5 sm:p-6 bg-secondary/30 rounded-2xl border border-border/50">
                <div className="qr-container bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-sm mb-5">
                  {selectedCrypto.qrImage ? (
                    <img src={selectedCrypto.qrImage} alt={`${selectedCrypto.name} QR Code`} />
                  ) : (
                    <QRCodeSVG value={selectedCrypto.address} level="H" />
                  )}
                </div>
                
                <div className="w-full space-y-2 text-center">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Network: {selectedCrypto.network}</span>
                  <div className="flex items-center gap-2 bg-background p-2 sm:p-3 rounded-xl border border-border/50 w-full group relative">
                    <p className="text-xs sm:text-sm font-mono text-foreground truncate flex-1 pl-2">{selectedCrypto.address}</p>
                    <button 
                      onClick={() => handleCopy(selectedCrypto.address)}
                      className="touch-target bg-secondary text-secondary-foreground rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors shrink-0 px-3"
                      aria-label="Copy address"
                    >
                      {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={handleConfirmCrypto} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="upm-receipt-email" className="text-sm font-medium text-foreground">Email (for receipt & download)</label>
                  <Input 
                    id="upm-receipt-email"
                    name="receiptEmail"
                    type="email" 
                    required 
                    placeholder="your@email.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="touch-target rounded-xl bg-background border-border text-foreground h-12"
                  />
                </div>

                <SafeScanVerification crypto={selectedCrypto} />

                <div className="flex gap-3">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => handleOpenChange(false)}
                    className="touch-target flex-1 rounded-xl py-6 text-base shadow-sm"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="touch-target flex-[2] rounded-xl py-6 text-base font-semibold shadow-lg"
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
          )}

          {/* STEP 4: Success */}
          {step === 4 && (
            <div className="py-10 flex flex-col items-center text-center space-y-5 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-2 ring-4 ring-green-500/5">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <DialogTitle className="text-2xl sm:text-3xl font-serif">Thank You!</DialogTitle>
              <p className="text-base text-muted-foreground leading-relaxed max-w-sm">
                Your pledge of <strong className="text-foreground">${amount}</strong> via <strong className="text-foreground">{selectedCrypto?.name}</strong> has been logged.
              </p>

              {track && (
                <div className="w-full mt-8 mb-4">
                  <Button 
                    onClick={handleDownload} 
                    disabled={isDownloading}
                    className="w-full rounded-xl py-7 text-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    {isDownloading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Download className="w-5 h-5 mr-2" />}
                    {isDownloading ? 'Downloading...' : `Download ${track.title} MP3`}
                  </Button>
                  <p className="text-xs text-muted-foreground mt-4">Click the button above to download your high-quality MP3 file.</p>
                </div>
              )}

              <Button onClick={() => handleOpenChange(false)} variant="outline" className="touch-target mt-4 rounded-xl px-8 w-full sm:w-auto h-12">
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UnifiedPaymentModal;