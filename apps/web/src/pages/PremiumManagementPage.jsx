import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Plus, Edit, Trash2, Music2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

const PremiumManagementPage = () => {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTrack, setEditingTrack] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    genre: '',
    price: '',
    description: '',
    artwork: null,
    file: null
  });

  useEffect(() => {
    fetchTracks();
  }, []);

  const fetchTracks = async () => {
    try {
      const records = await pb.collection('premium_music').getFullList({
        sort: '-createdAt',
        $autoCancel: false
      });
      setTracks(records);
    } catch (err) {
      console.error('Failed to fetch tracks:', err);
      toast.error('Failed to load tracks');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    formDataToSend.append('title', formData.title);
    formDataToSend.append('artist', formData.artist);
    formDataToSend.append('album', formData.album);
    formDataToSend.append('genre', formData.genre);
    formDataToSend.append('price', parseFloat(formData.price));
    formDataToSend.append('description', formData.description);
    if (formData.artwork) formDataToSend.append('artwork', formData.artwork);
    if (formData.file) formDataToSend.append('file', formData.file);

    try {
      if (editingTrack) {
        await pb.collection('premium_music').update(editingTrack.id, formDataToSend, { $autoCancel: false });
        toast.success('Track updated');
      } else {
        await pb.collection('premium_music').create(formDataToSend, { $autoCancel: false });
        toast.success('Track added');
      }
      setFormData({ title: '', artist: '', album: '', genre: '', price: '', description: '', artwork: null, file: null });
      setEditingTrack(null);
      setIsAddDialogOpen(false);
      fetchTracks();
    } catch (err) {
      console.error('Failed to save track:', err);
      toast.error('Failed to save track');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this track? This action cannot be undone.')) return;

    try {
      await pb.collection('premium_music').delete(id, { $autoCancel: false });
      toast.success('Track deleted');
      fetchTracks();
    } catch (err) {
      console.error('Delete failed:', err);
      toast.error('Failed to delete track');
    }
  };

  const openEditDialog = (track) => {
    setEditingTrack(track);
    setFormData({
      title: track.title,
      artist: track.artist,
      album: track.album || '',
      genre: track.genre || '',
      price: track.price.toString(),
      description: track.description || '',
      artwork: null,
      file: null
    });
  };

  return (
    <>
      <Helmet>
        <title>Premium management - Quantum Sound</title>
        <meta name="description" content="Manage premium music catalog" />
      </Helmet>

      <div className="min-h-screen bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Premium management</h1>
              <p className="text-muted-foreground">Manage the premium music catalog</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Add track
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-card-foreground">Add premium track</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Title *</Label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        required
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Artist *</Label>
                      <Input
                        value={formData.artist}
                        onChange={(e) => setFormData(prev => ({ ...prev, artist: e.target.value }))}
                        required
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Album</Label>
                      <Input
                        value={formData.album}
                        onChange={(e) => setFormData(prev => ({ ...prev, album: e.target.value }))}
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Genre</Label>
                      <Input
                        value={formData.genre}
                        onChange={(e) => setFormData(prev => ({ ...prev, genre: e.target.value }))}
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Price *</Label>
                      <Input
                        type="number"
                        step="0.01"
                        min="0.99"
                        value={formData.price}
                        onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                        required
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Description</Label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Artwork</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFormData(prev => ({ ...prev, artwork: e.target.files[0] }))}
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Audio file</Label>
                    <Input
                      type="file"
                      accept=".wav,.mp3,.flac,.mp4"
                      onChange={(e) => setFormData(prev => ({ ...prev, file: e.target.files[0] }))}
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Add track
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-64" />
              ))}
            </div>
          ) : tracks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tracks.map((track) => (
                <div key={track.id} className="bg-card rounded-xl p-6 shadow-lg border border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Music2 className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEditDialog(track)}
                            className="text-card-foreground hover:text-primary"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-card border-border max-w-2xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-card-foreground">Edit track</DialogTitle>
                          </DialogHeader>
                          <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label className="text-card-foreground">Title</Label>
                                <Input
                                  value={formData.title}
                                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                  className="bg-muted border-border text-foreground"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="text-card-foreground">Artist</Label>
                                <Input
                                  value={formData.artist}
                                  onChange={(e) => setFormData(prev => ({ ...prev, artist: e.target.value }))}
                                  className="bg-muted border-border text-foreground"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="text-card-foreground">Price</Label>
                                <Input
                                  type="number"
                                  step="0.01"
                                  value={formData.price}
                                  onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                                  className="bg-muted border-border text-foreground"
                                />
                              </div>
                            </div>
                            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                              Save changes
                            </Button>
                          </form>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(track.id)}
                        className="text-card-foreground hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <h3 className="font-semibold text-card-foreground mb-1 truncate">{track.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2 truncate">{track.artist}</p>
                  <p className="text-2xl font-bold text-primary tabular-nums">${track.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card rounded-xl border border-border">
              <Music2 className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground">No premium tracks yet</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PremiumManagementPage;