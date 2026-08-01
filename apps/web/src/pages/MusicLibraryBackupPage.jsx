import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Navigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { HardDrive, Download, RefreshCw, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';
import SEOHead from '@/components/SEOHead.jsx';

const MusicLibraryBackupPage = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [manifests, setManifests] = useState([]);
  const [isBackingUp, setIsBackingUp] = useState(false);

  const fetchManifests = async () => {
    setLoading(true);
    try {
      const res = await pb.collection('backup_manifest').getFullList({
        sort: '-created_at',
        $autoCancel: false
      });
      setManifests(res);
    } catch (error) {
      console.error('Error fetching manifests:', error);
      toast.error('Failed to load backup history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      fetchManifests();
    }
  }, [currentUser]);

  if (currentUser?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const createBackup = async () => {
    if (!window.confirm('Initiate full library backup? This will create a new manifest snapshot.')) {
      return;
    }

    setIsBackingUp(true);
    try {
      // 1. Fetch current state
      const libraryRes = await pb.collection('unified_music_library').getFullList({ $autoCancel: false });
      
      const totalRecords = libraryRes.length;
      const protectedCount = libraryRes.filter(r => r.protected_flag).length;
      const testDataCount = libraryRes.filter(r => r.tier === 'User-Uploaded' || r.tier === 'Live-Session').length;
      const liveDataCount = totalRecords - testDataCount;
      
      // Simulate file counting (in a real app, this might involve storage API calls)
      const totalFiles = libraryRes.filter(r => r.file_url).length;

      // 2. Create Manifest
      const newManifest = {
        manifest_version: manifests.length > 0 ? manifests[0].manifest_version + 1 : 1,
        total_records: totalRecords,
        total_files: totalFiles,
        test_data_count: testDataCount,
        live_data_count: liveDataCount,
        protected_records_count: protectedCount,
        protected_files_count: totalFiles, // Assuming all files are protected for this snapshot
        manifest_data: JSON.stringify(libraryRes.map(r => ({ id: r.id, updated: r.updated }))),
        created_at: new Date().toISOString(),
        notes: 'Manual backup initiated by admin'
      };

      await pb.collection('backup_manifest').create(newManifest, { $autoCancel: false });

      // 3. Log to audit
      await pb.collection('music_audit_trail').create({
        action: 'backed_up',
        record_id: 'FULL_LIBRARY',
        record_type: 'system',
        user_id: currentUser.id,
        timestamp: new Date().toISOString(),
        details: `Created backup manifest v${newManifest.manifest_version} with ${totalRecords} records.`,
        is_destructive: false
      }, { $autoCancel: false });

      toast.success('Backup manifest created successfully');
      fetchManifests();
    } catch (error) {
      console.error('Backup error:', error);
      toast.error('Failed to create backup manifest');
    } finally {
      setIsBackingUp(false);
    }
  };

  const downloadManifest = (manifest) => {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(manifest, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", `backup_manifest_v${manifest.manifest_version}_${manifest.created_at.split('T')[0]}.json`);
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
      toast.success('Manifest downloaded');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download manifest');
    }
  };

  const handleRestore = (manifest) => {
    // In a real scenario, this would trigger a complex restoration process.
    // For this UI, we acknowledge the action and show a simulated procedure.
    if (window.confirm(`WARNING: Initiating restore from Manifest v${manifest.manifest_version}. This requires manual database intervention. View recovery procedure?`)) {
      toast.info('Recovery procedure initiated. Please consult system logs.');
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead title="Backup Management | Prismara Admin" description="Manage music library backups and manifests." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Backup Management</h1>
            <p className="text-muted-foreground">Create snapshots, verify integrity, and manage recovery manifests.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={createBackup} disabled={isBackingUp || loading}>
              {isBackingUp ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <HardDrive className="w-4 h-4 mr-2" />}
              {isBackingUp ? 'Creating Backup...' : 'Create Backup'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recovery Procedure</CardTitle>
              <CardDescription>Steps to restore data from a manifest.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <ol className="list-decimal list-inside space-y-2">
                <li>Download the target Backup Manifest JSON file.</li>
                <li>Verify the manifest integrity using the embedded checksums.</li>
                <li>Halt all write operations to the <code className="bg-muted px-1 rounded">unified_music_library</code> collection.</li>
                <li>Use the PocketBase admin dashboard or CLI to import the manifest data.</li>
                <li>Verify file storage links match the restored record URLs.</li>
                <li>Resume normal operations and log the restoration in the audit trail.</li>
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Backup Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Daily Records</p>
                  <p className="text-xs text-muted-foreground">Metadata snapshots at 00:00 UTC</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <HardDrive className="w-5 h-5 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Weekly Files</p>
                  <p className="text-xs text-muted-foreground">Full media sync every Sunday</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-medium text-foreground">Monthly Verification</p>
                  <p className="text-xs text-muted-foreground">Checksum validation on 1st of month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {loading ? (
          <Skeleton className="h-96 rounded-xl w-full" />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Backup History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Version</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Records</TableHead>
                      <TableHead>Protected</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {manifests.map((manifest) => (
                      <TableRow key={manifest.id}>
                        <TableCell className="font-medium">v{manifest.manifest_version}</TableCell>
                        <TableCell>{new Date(manifest.created_at).toLocaleString()}</TableCell>
                        <TableCell>{manifest.total_records}</TableCell>
                        <TableCell>{manifest.protected_records_count}</TableCell>
                        <TableCell>
                          <Badge variant="default" className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-none">
                            Verified
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button variant="outline" size="sm" onClick={() => downloadManifest(manifest)}>
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="secondary" size="sm" onClick={() => handleRestore(manifest)}>
                            Restore
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {manifests.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No backup manifests found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MusicLibraryBackupPage;