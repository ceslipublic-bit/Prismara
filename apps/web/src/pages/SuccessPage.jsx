import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Loader2, AlertCircle } from 'lucide-react';
import apiServerClient from '@/lib/apiServerClient.js';
import pb from '@/lib/pocketbaseClient.js';
import { downloadTrack } from '@/utils/downloadTrack.js';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

const SuccessPage = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const trackId = searchParams.get('track_id');
  
  const [status, setStatus] = useState('loading'); // loading, success, error
  const [track, setTrack] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const verifyPayment = async () => {
      if (!sessionId) {
        setStatus('error');
        return;
      }

      try {
        const res = await apiServerClient.fetch(`/stripe/session/${sessionId}`);
        if (!res.ok) throw new Error('Failed to verify payment');
        const data = await res.json();
        
        setPaymentDetails(data);
        
        if (data.status === 'complete' || data.status === 'paid' || data.payment_status === 'paid') {
          setStatus('success');
          if (trackId) {
            const trackData = await pb.collection('unified_music_library').getOne(trackId, { $autoCancel: false });
            setTrack(trackData);
          }
        } else {
          setStatus('error');
        }
      } catch (err) {
        console.error(err);
        setStatus('error');
      }
    };

    verifyPayment();
  }, [sessionId, trackId]);

  const handleDownload = async () => {
    if (!track) return;
    setIsDownloading(true);
    try {
      await downloadTrack(track);
      toast.success('Download started successfully!');
    } catch (err) {
      toast.error('Failed to download track. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground">Verifying your support...</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-8 text-destructive border border-destructive/20">
          <AlertCircle className="w-10 h-10" strokeWidth={1.5} />
        </div>
        <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Verification Failed</h1>
        <p className="text-muted-foreground mb-8 max-w-md">We couldn't verify your payment session. Please contact support if you were charged.</p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background font-medium tracking-widest uppercase text-xs transition-all duration-500 hover:bg-primary hover:text-primary-foreground"
        >
          Return to Canvas
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-lg mx-auto"
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-8 border border-primary/20">
          <CheckCircle className="w-10 h-10" strokeWidth={1.5} />
        </div>
        
        <span className="text-xs font-medium tracking-widest uppercase text-primary block mb-4">Support Confirmed</span>
        <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-6 leading-tight">
          Thank you for your support.
        </h1>
        
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          Your contribution of <strong className="text-foreground">${((paymentDetails?.amountTotal || 100) / 100).toFixed(2)}</strong> was successful.
          {track && <span> You have secured <strong>{track.title}</strong> by {track.artist}.</span>}
        </p>

        {track && (
          <div className="mb-12">
            <Button 
              onClick={handleDownload} 
              disabled={isDownloading}
              size="lg"
              className="rounded-full px-8 py-6 text-base shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
            >
              {isDownloading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Download className="w-5 h-5 mr-2" />}
              {isDownloading ? 'Downloading...' : 'Download MP3'}
            </Button>
            <p className="text-xs text-muted-foreground mt-4">Click the button above to download your high-quality MP3 file.</p>
          </div>
        )}
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/store"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-foreground text-background font-medium tracking-widest uppercase text-xs transition-all duration-500 hover:bg-primary hover:text-primary-foreground hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
          >
            Return to Collection
          </Link>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-transparent border border-border text-foreground font-medium tracking-widest uppercase text-xs transition-all duration-500 hover:border-primary/50 hover:text-primary"
          >
            Back to Canvas
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default SuccessPage;