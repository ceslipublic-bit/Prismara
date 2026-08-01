import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText } from 'lucide-react';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

const LyricsUploadModal = ({ track, onUpdate }) => {
  const [open, setOpen] = useState(false);
  const [lyrics, setLyrics] = useState(track?.lyrics || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // Assuming 'user_music' collection as per user library.
      // If this needs to work for 'premium_music' (admin only), it would require admin auth,
      // but the prompt tasks #6 says update MusicLibraryPage (user_music) to include it.
      await pb.collection('user_music').update(track.id, { lyrics }, { $autoCancel: false });
      toast.success('Lyrics synchronized successfully');
      setOpen(false);
      if (onUpdate) onUpdate();
    } catch (err) {
      console.error(err);
      toast.error('Failed to synchronize lyrics');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className={`rounded-none hover:bg-white/10 ${track?.lyrics ? 'text-primary' : 'text-muted-foreground hover:text-white'}`} title={track?.lyrics ? "Edit Lyrics" : "Add Lyrics"}>
          <FileText className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-white/10 rounded-none sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display uppercase tracking-widest text-accent mb-2">Synchronize Lyrics</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest text-muted-foreground">Timestamped Lyrics</Label>
            <p className="text-xs text-muted-foreground/60 mb-2 font-light">
              Format: [MM:SS] Line of text<br/>
              Example:<br/>
              [00:15] The sky is falling<br/>
              [00:18.50] And I am standing tall
            </p>
            <Textarea 
              value={lyrics} 
              onChange={(e) => setLyrics(e.target.value)} 
              placeholder="Paste timestamped lyrics here..."
              className="bg-transparent border-white/20 rounded-none focus-visible:border-accent font-serif min-h-[300px] resize-none text-sm text-foreground placeholder:text-muted-foreground/30"
            />
          </div>
          <Button type="submit" disabled={isSaving} className="w-full bg-primary text-primary-foreground hover:bg-white rounded-none font-display uppercase tracking-widest h-12">
            {isSaving ? 'Processing...' : 'Commit Lyrics'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LyricsUploadModal;