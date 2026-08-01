import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useDonation } from '@/contexts/DonationContext.jsx';
import { CRYPTO_WALLETS } from '@/constants/cryptoWallets.js';
import SafeScanVerification from '@/components/SafeScanVerification.jsx';
import { Copy, CheckCircle2, Bitcoin, ArrowLeft, Loader2, Send, Download, Heart, CreditCard } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import pb from '@/lib/pocketbaseClient.js';
import apiServerClient from '@/lib/apiServerClient.js';
import { downloadTrack } from '@/utils/downloadTrack.js';
import { toast } from 'sonner';
import DonationAmountSelector from './DonationAmountSelector.jsx';

const DonationModal = () => {
  const { isOpen, closeDonation, trackId, step, setStep, selectedCrypto, setSelectedCrypto } = useDonation();
  const [amount, setAmount] = useState('1');
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [track, setTrack] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isStripeLoading, setIsStripeLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setAmount('1');
      setEmail('');
      setCopied(false);
      setTrack(null);
      setStep(1);
    } else if (trackId && trackId !== 'general') {
      pb.collection('unified_music_library').getOne(trackId, { $autoCancel: false })
        .then(setTrack)
        .catch(err => console.error('Failed to fetch track for donation modal:', err));
    }
  }, [isOpen, trackId, setStep]);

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
        closeDonation();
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

  const handleConfirmDonation = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter an email for the receipt');
      return;
    }

    setIsSubmitting(true);
    try {
      await pb.collection('donations').create({
        track_id: trackId || 'general',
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
    console.log('[DonationModal] handleDownload initiated');
    if (!track) {
      console.warn('[DonationModal] No track found to download');
      return;
    }
    setIsDownloading(true);
    try {
      console.log('[DonationModal] Calling downloadTrack utility');
      await downloadTrack(track);
      console.log('[DonationModal] downloadTrack utility completed');
      toast.success('Download started successfully!');
    } catch (err) {
      console.error('[DonationModal] Download failed:', err);
      toast.error('Failed to download track. Please try again.');
    } finally {
      setIsDownloading(false);
      console.log('[DonationModal] Resetting download state');
    }
  };

  const cryptoOptions = Object.values(CRYPTO_WALLETS);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeDonation()}>
      <DialogContent className="max-w-[95vw] sm:max-w-lg p-0 overflow-y-auto overflow-x-hidden bg-card border-border/50 shadow-2xl custom-scrollbar max-h-[70vh] sm:max-h-[90vh] !top-[40%] sm:!top-[50%] rounded-2xl">
        <div className="p-4 sm:p-6 md:p-8">
          
          {/* STEP 1: Amount & Method */}
          {step === 1 && (
            <div className="space-y-4 sm:space-y-6 animate-in fade-in zoom-in-95 duration-200">
              <div className="text-center space-y-2 sm:space-y-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-4 ring-4 ring-primary/5">
                  <Heart className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <DialogTitle className="text-xl sm:text-3xl font-serif tracking-tight">Support the Artist</DialogTitle>
                <DialogDescription className="text-sm sm:text-base px-2">
                  {track ? `Support ${track.artist} and download "${track.title}"` : 'Your contribution directly empowers the creator.'}
                </DialogDescription>
              </div>

              <div className="bg-secondary/40 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-border/50 mx-1 sm:mx-0">
                <DonationAmountSelector amount={amount} setAmount={setAmount} />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:gap-4 px-1 sm:px-0">
                <Button 
                  onClick={handleStripeCheckout}
                  disabled={isStripeLoading || Number(amount) < 1}
                  className="touch-target w-full py-5 sm:py-7 text-base sm:text-lg rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all group min-h-[44px]"
                >
                  {isStripeLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <CreditCard className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />}
                  Support with Card - ${amount || '1'}+
                </Button>
                
                <Button 
                  onClick={() => setStep(2)}
                  disabled={Number(amount) < 1}
                  variant="outline"
                  className="touch-target w-full py-5 sm:py-7 text-base sm:text-lg rounded-xl border-border/60 hover:bg-secondary shadow-sm group min-h-[44px]"
                >
                  <Bitcoin className="w-5 h-5 mr-2 text-foreground group-hover:scale-110 transition-transform" />
                  Support with Crypto
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Crypto Selection */}
          {step === 2 && (
            <div className="space-y-4 sm:space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-2 sm:mb-4">
                <button onClick={() => setStep(1)} className="touch-target min-h-[44px] min-w-[44px] p-2 -ml-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <DialogTitle className="text-lg sm:text-xl font-serif m-0">Select Cryptocurrency</DialogTitle>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {cryptoOptions.map((crypto) => (
                  <button
                    key={crypto.id}
                    onClick={() => {
                      setSelectedCrypto(crypto);
                      setStep(3);
                    }}
                    className="touch-target min-h-[44px] flex flex-row sm:flex-col items-center justify-start sm:justify-center p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border/50 bg-background hover:bg-secondary transition-all group hover:scale-[1.02] hover:shadow-md"
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full flex items-center justify-center mr-3 sm:mr-0 sm:mb-3 ${crypto.bg} ${crypto.color} group-hover:scale-110 transition-transform`}>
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

          {/* STEP 3: Wallet Details */}
          {step === 3 && selectedCrypto && (
            <div className="space-y-4 sm:space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="flex items-center gap-3 mb-2">
                <button onClick={() => setStep(2)} className="touch-target min-h-[44px] min-w-[44px] p-2 -ml-2 rounded-full hover:bg-secondary text-muted-foreground transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <DialogTitle className="text-lg sm:text-xl font-serif m-0">Donate {selectedCrypto.name}</DialogTitle>
              </div>

              <div className="flex flex-col items-center justify-center p-4 sm:p-6 bg-secondary/20 rounded-xl sm:rounded-2xl border border-border/50">
                <div className="qr-container bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-sm mb-3 sm:mb-4">
                  {selectedCrypto.qrImage ? (
                    <img src={selectedCrypto.qrImage} alt={`${selectedCrypto.name} QR Code`} />
                  ) : (
                    <QRCodeSVG value={selectedCrypto.address} level="H" />
                  )}
                </div>
                
                <div className="w-full space-y-2 text-center">
                  <span className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-muted-foreground">Network: {selectedCrypto.network}</span>
                  <div className="flex items-center gap-2 bg-background p-2 sm:p-3 rounded-lg sm:rounded-xl border border-border/50 w-full group relative">
                    <p className="text-[10px] sm:text-sm font-mono text-foreground truncate flex-1 pl-1 sm:pl-2">{selectedCrypto.address}</p>
                    <button 
                      onClick={() => handleCopy(selectedCrypto.address)}
                      className="touch-target min-h-[36px] sm:min-h-[44px] bg-secondary text-secondary-foreground rounded-md sm:rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors shrink-0 px-2 sm:px-3"
                      aria-label="Copy address"
                    >
                      {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={handleConfirmDonation} className="space-y-4 sm:space-y-5">
                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-xs sm:text-sm font-medium text-foreground">Email (for receipt & download)</label>
                  <Input 
                    type="email" 
                    required 
                    placeholder="your@email.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="touch-target min-h-[44px] rounded-lg sm:rounded-xl bg-background border-border text-foreground"
                  />
                </div>

                <SafeScanVerification crypto={selectedCrypto} />

                <Button 
                  type="submit" 
                  className="touch-target min-h-[44px] w-full rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold shadow-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <><Loader2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" /> Processing...</>
                  ) : (
                    <><Send className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> I Have Sent ${amount}</>
                  )}
                </Button>
              </form>
            </div>
          )}

          {/* STEP 4: Success */}
          {step === 4 && (
            <div className="py-6 sm:py-8 flex flex-col items-center text-center space-y-3 sm:space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-1 sm:mb-2">
                <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <DialogTitle className="text-xl sm:text-2xl font-serif">Thank You!</DialogTitle>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-sm px-2">
                Your pledge of <strong className="text-foreground">${amount}</strong> via <strong className="text-foreground">{selectedCrypto?.name}</strong> has been logged. 
                Once verified on the blockchain, your support will directly empower the artist.
              </p>

              {track && (
                <div className="w-full mt-4 sm:mt-6 mb-1 sm:mb-2">
                  <Button 
                    onClick={handleDownload} 
                    disabled={isDownloading}
                    className="touch-target min-h-[44px] w-full rounded-lg sm:rounded-xl py-5 sm:py-6 text-sm sm:text-base shadow-md"
                  >
                    {isDownloading ? <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" /> : <Download className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />}
                    {isDownloading ? 'Downloading...' : `Download ${track.title} MP3`}
                  </Button>
                  <p className="text-[10px] sm:text-xs text-muted-foreground mt-2 sm:mt-3">Click the button above to download your high-quality MP3 file.</p>
                </div>
              )}

              <Button onClick={closeDonation} variant="outline" className="touch-target min-h-[44px] mt-2 sm:mt-4 rounded-lg sm:rounded-xl px-8 w-full sm:w-auto">
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DonationModal;