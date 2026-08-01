import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Plus, Edit, Trash2, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

const LiveManagementPage = () => {
  const [streams, setStreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStream, setEditingStream] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    streamUrl: '',
    isActive: false,
    scheduledStart: '',
    scheduledEnd: ''
  });

  useEffect(() => {
    fetchStreams();
  }, []);

  const fetchStreams = async () => {
    try {
      const records = await pb.collection('live_sessions').getFullList({
        sort: '-createdAt',
        $autoCancel: false
      });
      setStreams(records);
    } catch (err) {
      console.error('Failed to fetch streams:', err);
      toast.error('Failed to load streams');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStream) {
        await pb.collection('live_sessions').update(editingStream.id, formData, { $autoCancel: false });
        toast.success('Stream updated');
      } else {
        await pb.collection('live_sessions').create(formData, { $autoCancel: false });
        toast.success('Stream created');
      }
      setFormData({ title: '', description: '', streamUrl: '', isActive: false, scheduledStart: '', scheduledEnd: '' });
      setEditingStream(null);
      setIsAddDialogOpen(false);
      fetchStreams();
    } catch (err) {
      console.error('Failed to save stream:', err);
      toast.error('Failed to save stream');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this stream? This action cannot be undone.')) return;

    try {
      await pb.collection('live_sessions').delete(id, { $autoCancel: false });
      toast.success('Stream deleted');
      fetchStreams();
    } catch (err) {
      console.error('Delete failed:', err);
      toast.error('Failed to delete stream');
    }
  };

  const openEditDialog = (stream) => {
    setEditingStream(stream);
    setFormData({
      title: stream.title,
      description: stream.description || '',
      streamUrl: stream.streamUrl,
      isActive: stream.isActive,
      scheduledStart: stream.scheduledStart || '',
      scheduledEnd: stream.scheduledEnd || ''
    });
  };

  return (
    <>
      <Helmet>
        <title>Live radio management - Quantum Sound</title>
        <meta name="description" content="Manage live radio broadcasts" />
      </Helmet>

      <div className="min-h-screen bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Live radio management</h1>
              <p className="text-muted-foreground">Manage live broadcasts and schedule</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Add stream
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-card-foreground">Add live stream</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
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
                    <Label className="text-card-foreground">Description</Label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Stream URL *</Label>
                    <Input
                      value={formData.streamUrl}
                      onChange={(e) => setFormData(prev => ({ ...prev, streamUrl: e.target.value }))}
                      required
                      placeholder="https://stream.example.com/live"
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="isActive"
                      checked={formData.isActive}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                    />
                    <Label htmlFor="isActive" className="text-card-foreground cursor-pointer">
                      Active (broadcasting now)
                    </Label>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Scheduled start</Label>
                      <Input
                        type="datetime-local"
                        value={formData.scheduledStart}
                        onChange={(e) => setFormData(prev => ({ ...prev, scheduledStart: e.target.value }))}
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Scheduled end</Label>
                      <Input
                        type="datetime-local"
                        value={formData.scheduledEnd}
                        onChange={(e) => setFormData(prev => ({ ...prev, scheduledEnd: e.target.value }))}
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Add stream
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          ) : streams.length > 0 ? (
            <div className="space-y-4">
              {streams.map((stream) => (
                <div key={stream.id} className="bg-card rounded-xl p-6 shadow-lg border border-border flex items-center gap-6">
                  <div className="w-16 h-16 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Radio className="w-8 h-8 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-semibold text-card-foreground">{stream.title}</h3>
                      {stream.isActive && (
                        <span className="text-xs font-semibold text-accent uppercase tracking-wide px-2 py-1 bg-accent/20 rounded">
                          Live
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{stream.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(stream)}
                          className="text-card-foreground hover:text-primary"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-card border-border max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-card-foreground">Edit stream</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="space-y-2">
                            <Label className="text-card-foreground">Title</Label>
                            <Input
                              value={formData.title}
                              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                              className="bg-muted border-border text-foreground"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-card-foreground">Stream URL</Label>
                            <Input
                              value={formData.streamUrl}
                              onChange={(e) => setFormData(prev => ({ ...prev, streamUrl: e.target.value }))}
                              className="bg-muted border-border text-foreground"
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox
                              id="editIsActive"
                              checked={formData.isActive}
                              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                            />
                            <Label htmlFor="editIsActive" className="text-card-foreground cursor-pointer">
                              Active
                            </Label>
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
                      onClick={() => handleDelete(stream.id)}
                      className="text-card-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card rounded-xl border border-border">
              <Radio className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground">No streams yet</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LiveManagementPage;