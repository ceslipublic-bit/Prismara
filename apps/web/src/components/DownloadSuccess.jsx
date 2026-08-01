import React, { useState } from 'react';
import { CheckCircle2, Download, Music, FileAudio, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { downloadTrack } from '@/utils/downloadTrack.js';
import { toast } from 'sonner';

const DownloadSuccess = ({ track, amount, onClose }) => {
  const [downloadingFormat, setDownloadingFormat] = useState(null);

  const handleDownload = async (format) => {
    if (!track) return;
    setDownloadingFormat(format);
    try {
      await downloadTrack(track, format);
      toast.success(`${format.toUpperCase()} download started successfully!`);
    } catch (err) {
      toast.error(`Failed to download ${format.toUpperCase()}. Please try again.`);
    } finally {
      setDownloadingFormat(null);
    }
  };

  return (
    <div className="py-8 flex flex-col items-center text-center space-y-6 animate-in zoom-in-95 duration-300">
      <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-2 ring-4 ring-green-500/5">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground">Payment Successful!</h2>
        <p className="text-base text-muted-foreground leading-relaxed max-w-md mx-auto">
          Thank you for your support of <strong className="text-foreground">${amount}</strong>. Your high-quality audio files are ready.
        </p>
      </div>

      {track && (
        <div className="w-full max-w-sm space-y-3 mt-6">
          <Button 
            onClick={() => handleDownload('mp3')} 
            disabled={downloadingFormat !== null}
            className="w-full rounded-xl py-6 text-base shadow-sm hover:shadow-md transition-all bg-primary text-primary-foreground"
          >
            {downloadingFormat === 'mp3' ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Music className="w-5 h-5 mr-2" />}
            Download MP3 (320kbps)
          </Button>
          
          <Button 
            onClick={() => handleDownload('wav')} 
            disabled={downloadingFormat !== null}
            variant="outline"
            className="w-full rounded-xl py-6 text-base shadow-sm hover:shadow-md transition-all"
          >
            {downloadingFormat === 'wav' ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <FileAudio className="w-5 h-5 mr-2" />}
            Download WAV (Lossless)
          </Button>

          <Button 
            onClick={() => handleDownload('flac')} 
            disabled={downloadingFormat !== null}
            variant="outline"
            className="w-full rounded-xl py-6 text-base shadow-sm hover:shadow-md transition-all"
          >
            {downloadingFormat === 'flac' ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <FileAudio className="w-5 h-5 mr-2" />}
            Download FLAC (Hi-Res)
          </Button>
        </div>
      )}

      <Button onClick={onClose} variant="ghost" className="touch-target mt-6 rounded-xl px-8 w-full sm:w-auto h-12">
        Return to Collection
      </Button>
    </div>
  );
};

export default DownloadSuccess;