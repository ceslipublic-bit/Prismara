import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import apiServerClient from '@/lib/apiServerClient.js';
import { CheckCircle2, AlertCircle, Loader2, Download, Music, RefreshCcw, Mail, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import SEOHead from '@/components/SEOHead.jsx';

const PaymentStatusPage = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [errorMsg, setErrorMsg] = useState('');
  const [errorStep, setErrorStep] = useState('');
  const [purchase, setPurchase] = useState(null);
  const [track, setTrack] = useState(null);
  const processedRef = useRef(false);

  const sessionId = searchParams.get('session_id');
  const trackId = searchParams.get('track_id');
  const email = searchParams.get('email');
  const price = parseFloat(searchParams.get('price'));
  const currency = searchParams.get('currency') || 'USD';

  const generateSecureToken = () => {
    const array = new Uint8Array(32);
    window.crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  };

  const verifyPayment = async () => {
    if (processedRef.current) return;
    processedRef.current = true;
    setStatus('verifying');
    setErrorMsg('');
    setErrorStep('');

    console.log('[PaymentStatus] Step 1: Retrieved URL params', { sessionId, trackId, email, price, currency });

    if (!sessionId || !trackId || !email) {
      setStatus('error');
      setErrorStep('Initialization');
      setErrorMsg('Missing required order information in URL parameters.');
      return;
    }

    try {
      console.log(`[PaymentStatus] Step 2: Fetching Stripe session ${sessionId}`);
      const sessionRes = await apiServerClient.fetch(`/stripe/session/${sessionId}`);
      
      if (!sessionRes.ok) {
        const errData = await sessionRes.json().catch(() => ({}));
        throw new Error(errData.error || `Failed to verify payment session (HTTP ${sessionRes.status})`);
      }
      
      const sessionData = await sessionRes.json();
      console.log('[PaymentStatus] Step 3: Received session data', sessionData);

      // Handle both possible response formats from backend
      const paymentStatus = sessionData.payment_status || sessionData.status;
      console.log(`[PaymentStatus] Step 4: Checking payment status: ${paymentStatus}`);

      if (paymentStatus !== 'paid') {
        setStatus('error');
        setErrorStep('Payment Verification');
        setErrorMsg(`Payment has not been completed. Current status: '${paymentStatus}'.`);
        return;
      }

      console.log(`[PaymentStatus] Step 5: Fetching track info for ${trackId}`);
      const trackRecord = await pb.collection('unified_music_library').getOne(trackId, {
        $autoCancel: false
      }).catch(err => {
        throw new Error(`Failed to fetch track details: ${err.message}`);
      });
      setTrack(trackRecord);

      console.log('[PaymentStatus] Step 6: Generating secure download token');
      const token = generateSecureToken();
      const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(); // 30 days

      console.log('[PaymentStatus] Step 7: Creating purchase record in PocketBase');
      const userId = pb.authStore.model?.id || '';
      
      const record = await pb.collection('purchases').create({
        track_id: trackId,
        user_id: userId,
        email: email,
        amount: price,
        currency: currency,
        payment_method: 'stripe',
        payment_status: 'completed',
        download_token: token,
        expires_at: expiresAt
      }, { $autoCancel: false }).catch(err => {
        throw new Error(`Failed to create purchase record: ${err.message}`);
      });

      console.log('[PaymentStatus] Step 8: Purchase record created successfully', record.id);
      setPurchase(record);

      console.log('[PaymentStatus] Step 9: Attempting fallback email sending');
      try {
        await apiServerClient.fetch('/stripe/send-purchase-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            purchaseId: record.id,
            email: email,
            downloadToken: token,
            trackTitle: trackRecord.title
          })
        });
        console.log('[PaymentStatus] Step 10: Fallback email request sent successfully');
      } catch (emailErr) {
        console.error('[PaymentStatus] Email sending failed (non-blocking):', emailErr);
        // We do not throw here because the purchase is already successful
      }

      setStatus('success');

    } catch (err) {
      console.error('[PaymentStatus] Error during verification process:', err);
      setStatus('error');
      setErrorStep(err.message.includes('track details') ? 'Track Fetch' : err.message.includes('purchase record') ? 'Database Save' : 'Processing');
      setErrorMsg(err.message || 'An unexpected error occurred while finalizing your order.');
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [searchParams]);

  const handleRetry = () => {
    processedRef.current = false;
    verifyPayment();
  };

  const supportEmailBody = `Hello Support,%0D%0A%0D%0AI am experiencing an issue with my recent purchase.%0D%0A%0D%0ASession ID: ${sessionId || 'N/A'}%0D%0AError Step: ${errorStep}%0D%0AError Message: ${errorMsg}%0D%0A%0D%0APlease help me resolve this.`;

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 py-12 bg-background/50">
      <SEOHead title="Order Status | Prismara" description="Verifying your secure purchase." />
      
      <Card className="max-w-lg w-full overflow-hidden border-border/50 shadow-2xl">
        {status === 'verifying' && (
          <div className="p-12 flex flex-col items-center text-center space-y-6">
            <Loader2 className="w-16 h-16 text-primary animate-spin" />
            <h2 className="text-2xl font-serif font-bold">Verifying Payment...</h2>
            <p className="text-muted-foreground">Please wait while we securely confirm your transaction with Stripe.</p>
            {sessionId && <p className="text-xs text-muted-foreground/50 font-mono">Session: {sessionId.substring(0, 15)}...</p>}
          </div>
        )}

        {status === 'error' && (
          <div className="p-8 md:p-12 flex flex-col items-center text-center space-y-6 bg-destructive/5">
            <AlertCircle className="w-16 h-16 text-destructive" />
            <div className="space-y-2">
              <h2 className="text-2xl font-serif font-bold text-foreground">Verification Failed</h2>
              <p className="text-muted-foreground">We encountered an issue while processing your order.</p>
            </div>
            
            <div className="w-full bg-background/50 p-4 rounded-xl border border-destructive/20 text-left space-y-2">
              <p className="text-sm font-medium text-destructive">Error Details:</p>
              <p className="text-sm text-muted-foreground"><span className="font-medium">Step:</span> {errorStep || 'Unknown'}</p>
              <p className="text-sm text-muted-foreground"><span className="font-medium">Message:</span> {errorMsg}</p>
              {sessionId && <p className="text-xs text-muted-foreground font-mono mt-2 break-all">ID: {sessionId}</p>}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full mt-4">
              <Button onClick={handleRetry} variant="outline" className="flex-1">
                <RefreshCcw className="w-4 h-4 mr-2" />
                Retry
              </Button>
              <Button asChild className="flex-1">
                <a href={`mailto:support@prismara.com?subject=Purchase Issue - ${sessionId}&body=${supportEmailBody}`}>
                  <Headphones className="w-4 h-4 mr-2" />
                  Contact Support
                </a>
              </Button>
            </div>
          </div>
        )}

        {status === 'success' && purchase && track && (
          <div className="animate-in fade-in zoom-in duration-500">
            <div className="bg-primary/10 p-10 flex flex-col items-center text-center space-y-4 border-b border-primary/20">
              <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-2 shadow-lg ring-4 ring-green-500/10">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h1 className="text-3xl font-serif font-bold text-foreground">Payment Successful!</h1>
              <p className="text-foreground/80 font-medium">Thank you for supporting the artist.</p>
            </div>
            
            <div className="p-8 space-y-8 bg-card">
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl border border-border">
                <div className="w-16 h-16 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground shrink-0 overflow-hidden">
                  {track.artwork ? (
                    <img src={pb.files.getUrl(track, track.artwork)} alt={track.title} className="w-full h-full object-cover" />
                  ) : (
                    <Music className="w-8 h-8" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg text-foreground truncate">{track.title}</h3>
                  <p className="text-sm text-muted-foreground truncate">{track.artist || 'Unknown Artist'}</p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3 p-4 bg-secondary/30 rounded-xl border border-border/50">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-muted-foreground leading-relaxed">
                    A confirmation email with your download link has been sent to <strong className="text-foreground">{purchase.email}</strong>.
                  </p>
                </div>
                
                <div className="bg-background p-4 rounded-xl border border-border space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Amount Paid</span>
                    <span className="font-medium text-foreground">${purchase.amount.toFixed(2)} {purchase.currency}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Order ID</span>
                    <span className="font-mono text-xs text-foreground">{purchase.id}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Link Expires</span>
                    <span className="font-medium text-foreground">30 Days</span>
                  </div>
                </div>
              </div>

              <Button asChild className="w-full py-6 text-lg rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
                <Link to={`/download/${purchase.download_token}`} onClick={() => console.log('[PaymentStatusPage] Navigating to download page with token:', purchase.download_token)}>
                  <Download className="w-5 h-5 mr-2" />
                  Go to Download Page
                </Link>
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default PaymentStatusPage;