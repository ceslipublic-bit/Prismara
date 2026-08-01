import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import { Download, AlertCircle, Loader2, Music, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import SEOHead from '@/components/SEOHead.jsx';
import { toast } from 'sonner';

const DownloadPage = () => {
  const { downloadToken } = useParams();
  const [status, setStatus] = useState('verifying'); // verifying, ready, downloading, error, expired
  const [purchase, setPurchase] = useState(null);
  const [track, setTrack] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const verifyToken = async () => {
      try {
        // Find purchase by token
        const records = await pb.collection('purchases').getList(1, 1, {
          filter: `download_token="${downloadToken}"`,
          $autoCancel: false
        });

        if (records.items.length === 0) {
          setStatus('error');
          setErrorMsg('Invalid or missing download token. Please check your link.');
          return;
        }

        const purchaseRecord = records.items[0];
        setPurchase(purchaseRecord);

        // Check expiration
        const now = new Date();
        const expiresAt = new Date(purchaseRecord.expires_at);
        if (now > expiresAt) {
          setStatus('expired');
          setErrorMsg('This download link has expired (24 hours past purchase).');
          return;
        }

        // Check download limit
        if (purchaseRecord.download_count >= 5) {
          setStatus('expired');
          setErrorMsg('Maximum download limit (5) reached for this link.');
          return;
        }

        // Fetch track metadata
        const trackRecord = await pb.collection('unified_music_library').getOne(purchaseRecord.track_id, {
          $autoCancel: false
        });
        setTrack(trackRecord);
        setStatus('ready');

      } catch (err) {
        console.error('Error verifying download:', err);
        setStatus('error');
        setErrorMsg('An error occurred while verifying your download link.');
      }
    };

    verifyToken();
  }, [downloadToken]);

  const handleDownload = async () => {
    if (!track || !purchase) return;

    setStatus('downloading');
    try {
      // 1. Get the actual file URL from PocketBase
      const fileUrl = pb.files.getUrl(track, track.file);

      // 2. Update the purchase record (increment count)
      await pb.collection('purchases').update(purchase.id, {
        download_count: purchase.download_count + 1,
        downloaded_at: new Date().toISOString()
      }, { $autoCancel: false });

      // 3. Log the download event (silently fail if user lacks admin perms, as normal users can't write to download_events)
      try {
        await pb.collection('download_events').create({
          purchase_id: purchase.id,
          user_agent: navigator.userAgent,
          success: true
        }, { $autoCancel: false });
      } catch (logErr) {
        // Ignored - guest users might not have permission to write to audit logs depending on strictness
      }

      // 4. Trigger download
      const a = document.createElement('a');
      a.href = fileUrl;
      a.download = `${track.title} - ${track.artist || 'Artist'}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      toast.success('Download started!');
      
      // Update local state to reflect new count
      setPurchase(prev => ({
        ...prev,
        download_count: prev.download_count + 1
      }));
      
      setStatus('ready');

    } catch (err) {
      console.error('Download trigger error:', err);
      toast.error('Failed to start download. Please try again.');
      setStatus('ready');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 py-12 bg-background/50">
      <SEOHead title="Download Your Music | Prismara" description="Secure music download portal." />
      
      <Card className="max-w-lg w-full overflow-hidden border-border/50 shadow-2xl">
        {status === 'verifying' && (
          <div className="p-12 flex flex-col items-center text-center space-y-6">
            <Loader2 className="w-16 h-16 text-primary animate-spin" />
            <h2 className="text-2xl font-bold">Verifying Secure Link...</h2>
            <p className="text-muted-foreground">Please wait while we prepare your download.</p>
          </div>
        )}

        {(status === 'error' || status === 'expired') && (
          <div className="p-12 flex flex-col items-center text-center space-y-6 bg-destructive/5">
            <AlertCircle className="w-16 h-16 text-destructive" />
            <h2 className="text-2xl font-bold text-foreground">
              {status === 'expired' ? 'Link Expired' : 'Download Unavailable'}
            </h2>
            <p className="text-muted-foreground max-w-sm">{errorMsg}</p>
            <Button asChild className="w-full mt-4">
              <Link to="/">Return to Home</Link>
            </Button>
          </div>
        )}

        {(status === 'ready' || status === 'downloading') && track && (
          <>
            <div className="bg-primary/10 p-8 flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-background rounded-2xl shadow-md flex items-center justify-center text-primary">
                <Music className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{track.title}</h1>
                <p className="text-primary font-medium">{track.artist || 'Unknown Artist'}</p>
              </div>
            </div>
            
            <div className="p-8 space-y-6 bg-card">
              <div className="bg-muted/50 rounded-xl p-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Purchased By</span>
                  <span className="font-medium text-foreground">{purchase.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Downloads Used</span>
                  <span className="font-medium text-foreground">
                    {purchase.download_count} / 5
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expires</span>
                  <span className="font-medium text-foreground">
                    {new Date(purchase.expires_at).toLocaleString()}
                  </span>
                </div>
              </div>

              <Button 
                onClick={handleDownload} 
                disabled={status === 'downloading'}
                className="w-full py-6 text-lg rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                {status === 'downloading' ? (
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                ) : (
                  <Download className="w-5 h-5 mr-2" />
                )}
                {status === 'downloading' ? 'Downloading...' : 'Download Audio File'}
              </Button>

              {purchase.download_count > 0 && (
                <div className="flex items-center justify-center gap-2 text-sm text-green-500">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Download previously completed</span>
                </div>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default DownloadPage;