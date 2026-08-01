import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Navigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DollarSign, RefreshCw, Save, X, Edit2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import SEOHead from '@/components/SEOHead.jsx';

const PricingManagementPage = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tracks, setTracks] = useState([]);
  
  // Inline editing state
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ price: '', is_purchasable: false });
  const [savingId, setSavingId] = useState(null);

  // Bulk update state
  const [bulkPrice, setBulkPrice] = useState('1.00');
  const [bulkPurchasable, setBulkPurchasable] = useState(true);
  const [bulkLoading, setBulkLoading] = useState(false);

  const fetchTracks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await pb.collection('unified_music_library').getList(1, 500, {
        sort: '-created',
        $autoCancel: false
      });
      setTracks(res.items);
    } catch (err) {
      console.error('Error fetching tracks:', err);
      setError('Failed to load tracks. Please try again.');
      toast.error('Failed to load tracks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      fetchTracks();
    }
  }, [currentUser]);

  if (currentUser?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const handleEditClick = (track) => {
    setEditingId(track.id);
    setEditForm({
      price: track.price?.toString() || '1.00',
      is_purchasable: track.is_purchasable ?? false
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({ price: '', is_purchasable: false });
  };

  const handleSaveEdit = async (trackId) => {
    const parsedPrice = parseFloat(editForm.price);
    if (isNaN(parsedPrice) || parsedPrice < 0.01) {
      toast.error('Price must be a valid number greater than 0');
      return;
    }

    setSavingId(trackId);
    try {
      await pb.collection('unified_music_library').update(trackId, {
        price: parsedPrice,
        is_purchasable: editForm.is_purchasable
      }, { $autoCancel: false });
      
      toast.success('Track pricing updated successfully');
      setEditingId(null);
      
      // Optimistic update
      setTracks(tracks.map(t => 
        t.id === trackId 
          ? { ...t, price: parsedPrice, is_purchasable: editForm.is_purchasable } 
          : t
      ));
    } catch (err) {
      console.error('Error updating track:', err);
      toast.error('Failed to update track pricing');
    } finally {
      setSavingId(null);
    }
  };

  const handleBulkUpdate = async () => {
    const parsedPrice = parseFloat(bulkPrice);
    if (isNaN(parsedPrice) || parsedPrice < 0.01) {
      toast.error('Bulk price must be a valid number greater than 0');
      return;
    }

    if (!window.confirm(`Are you sure you want to update ALL ${tracks.length} tracks to $${parsedPrice.toFixed(2)} and set purchasable to ${bulkPurchasable}?`)) {
      return;
    }

    setBulkLoading(true);
    let successCount = 0;
    let failCount = 0;

    try {
      // Process in batches to avoid overwhelming the server
      for (const track of tracks) {
        try {
          await pb.collection('unified_music_library').update(track.id, {
            price: parsedPrice,
            is_purchasable: bulkPurchasable
          }, { $autoCancel: false });
          successCount++;
        } catch (e) {
          console.error(`Failed to update track ${track.id}:`, e);
          failCount++;
        }
      }

      if (failCount === 0) {
        toast.success(`Successfully updated all ${successCount} tracks`);
      } else {
        toast.warning(`Updated ${successCount} tracks, but ${failCount} failed`);
      }
      
      fetchTracks();
    } catch (err) {
      console.error('Bulk update error:', err);
      toast.error('A critical error occurred during bulk update');
    } finally {
      setBulkLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead title="Pricing Management | Prismara Admin" description="Manage track pricing and availability." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Pricing Management</h1>
            <p className="text-muted-foreground">Configure individual track prices and purchase availability.</p>
          </div>
          <Button onClick={fetchTracks} disabled={loading} variant="outline">
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </Button>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-destructive/10 text-destructive rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5" />
              <p>{error}</p>
            </div>
            <Button variant="outline" size="sm" onClick={fetchTracks}>Retry</Button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
          <Card className="lg:col-span-1 bg-muted/30 border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Bulk Update</CardTitle>
              <CardDescription>Apply settings to all tracks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Default Price (USD)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    type="number" 
                    min="0.01" 
                    step="0.01" 
                    className="pl-9" 
                    value={bulkPrice}
                    onChange={(e) => setBulkPrice(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <label className="text-sm font-medium text-foreground">Purchasable</label>
                <Switch 
                  checked={bulkPurchasable}
                  onCheckedChange={setBulkPurchasable}
                />
              </div>
              <Button 
                className="w-full mt-4" 
                onClick={handleBulkUpdate}
                disabled={bulkLoading || loading || tracks.length === 0}
              >
                {bulkLoading ? 'Updating...' : 'Apply to All'}
              </Button>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Track Inventory</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-lg" />)}
                </div>
              ) : (
                <div className="rounded-md border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead>Track Title</TableHead>
                        <TableHead>Artist</TableHead>
                        <TableHead className="w-[150px]">Price (USD)</TableHead>
                        <TableHead className="w-[120px]">Status</TableHead>
                        <TableHead className="text-right w-[140px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tracks.map((track) => {
                        const isEditing = editingId === track.id;
                        const isSaving = savingId === track.id;

                        return (
                          <TableRow key={track.id} className={isEditing ? "bg-muted/20" : ""}>
                            <TableCell className="font-medium">{track.title}</TableCell>
                            <TableCell className="text-muted-foreground">{track.artist || 'Unknown'}</TableCell>
                            
                            <TableCell>
                              {isEditing ? (
                                <div className="relative">
                                  <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                                  <Input 
                                    type="number" 
                                    min="0.01" 
                                    step="0.01" 
                                    className="h-8 pl-7 w-24" 
                                    value={editForm.price}
                                    onChange={(e) => setEditForm({...editForm, price: e.target.value})}
                                  />
                                </div>
                              ) : (
                                <span className="font-mono">${(track.price || 0).toFixed(2)}</span>
                              )}
                            </TableCell>
                            
                            <TableCell>
                              {isEditing ? (
                                <Switch 
                                  checked={editForm.is_purchasable}
                                  onCheckedChange={(checked) => setEditForm({...editForm, is_purchasable: checked})}
                                />
                              ) : (
                                track.is_purchasable ? (
                                  <Badge variant="default" className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-none">Active</Badge>
                                ) : (
                                  <Badge variant="secondary" className="text-muted-foreground">Disabled</Badge>
                                )
                              )}
                            </TableCell>
                            
                            <TableCell className="text-right">
                              {isEditing ? (
                                <div className="flex items-center justify-end gap-2">
                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleCancelEdit} disabled={isSaving}>
                                    <X className="w-4 h-4" />
                                  </Button>
                                  <Button size="icon" variant="default" className="h-8 w-8" onClick={() => handleSaveEdit(track.id)} disabled={isSaving}>
                                    {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                  </Button>
                                </div>
                              ) : (
                                <Button size="sm" variant="ghost" onClick={() => handleEditClick(track)}>
                                  <Edit2 className="w-4 h-4 mr-2" /> Edit
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                      {tracks.length === 0 && !loading && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                            No tracks found in the library.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PricingManagementPage;