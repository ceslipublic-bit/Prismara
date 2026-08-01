import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Copy, Download, Mail, Clock } from 'lucide-react';
import { toast } from 'sonner';

const DownloadSuccessModal = ({ isOpen, onClose, track, purchaseRecord }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!purchaseRecord?.expires_at) return;

    const calculateTimeLeft = () => {
      const expires = new Date(purchaseRecord.expires_at).getTime();
      const now = new Date().getTime();
      const diff = expires - now;

      if (diff <= 0) {
        return 'Expired';
      }

      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      return `${hours}h ${minutes}m ${seconds}s`;
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [purchaseRecord]);

  if (!track || !purchaseRecord) return null;

  const downloadUrl = `${window.location.origin}/download/${purchaseRecord.download_token}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(downloadUrl).then(() => {
      toast.success('Download link copied to clipboard');
    }).catch(() => {
      toast.error('Failed to copy link');
    });
  };

  const handleDownloadNow = () => {
    // Open the download page in a new tab to trigger the download flow
    window.open(downloadUrl, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] mobile-slide-modal border-green-500/20">
        <DialogHeader className="text-center pt-6">
          <div className="mx-auto w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <DialogTitle className="text-2xl font-serif">Payment Successful!</DialogTitle>
          <DialogDescription className="text-center text-balance mt-2">
            Thank you for purchasing <strong>{track.title}</strong>. Your high-quality audio file is ready.
          </DialogDescription>
        </DialogHeader>

        <div className="my-6 space-y-4">
          <div className="p-4 bg-muted/40 rounded-xl border border-border flex flex-col gap-3">
            <div className="flex items-start gap-3 text-sm text-muted-foreground">
              <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p>A backup of this download link has been sent to <strong>{purchaseRecord.email}</strong>.</p>
            </div>
            <div className="flex items-center justify-between gap-4 mt-2 pt-4 border-t border-border/50">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Clock className="w-4 h-4 text-orange-500" />
                <span className={timeLeft === 'Expired' ? 'text-destructive' : 'text-foreground'}>
                  Expires in: <span className="font-mono">{timeLeft}</span>
                </span>
              </div>
              <div className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-md">
                Limit: 5 downloads
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button 
            onClick={handleDownloadNow} 
            className="w-full py-6 text-lg rounded-xl font-semibold shadow-md hover:shadow-lg transition-all bg-green-600 hover:bg-green-700 text-white"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Now
          </Button>
          <Button 
            variant="outline"
            onClick={handleCopyLink} 
            className="w-full py-6 text-base rounded-xl font-medium"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy Link
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DownloadSuccessModal;