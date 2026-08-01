import React, { useState, useEffect } from 'react';
import { Shield, Database, FileAudio, AlertTriangle, CheckCircle2, Download, Activity, HardDrive } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import SEOHead from '@/components/SEOHead.jsx';
import pb from '@/lib/pocketbaseClient';
import ProtectedRecordsModal from '@/components/ProtectedRecordsModal.jsx';
import ProtectedFilesModal from '@/components/ProtectedFilesModal.jsx';

const MusicLibraryStatusPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [isRecordsModalOpen, setIsRecordsModalOpen] = useState(false);
  const [isFilesModalOpen, setIsFilesModalOpen] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        
        // Fetch total library records
        const libraryRes = await pb.collection('unified_music_library').getList(1, 1, { $autoCancel: false });
        const totalLibrary = libraryRes.totalItems;
        
        // Fetch test vs live data
        const testDataRes = await pb.collection('unified_music_library').getList(1, 1, {
          filter: 'tier = "User-Uploaded" || tier = "Live-Session"',
          $autoCancel: false
        });
        const testDataCount = testDataRes.totalItems;
        const liveDataCount = totalLibrary - testDataCount;

        // Fetch protected records
        const protectedRecordsRes = await pb.collection('protected_records').getList(1, 1, { $autoCancel: false });
        const protectedRecordsCount = protectedRecordsRes.totalItems;

        // Fetch protected files
        const protectedFilesRes = await pb.collection('protected_files').getList(1, 1, { $autoCancel: false });
        const protectedFilesCount = protectedFilesRes.totalItems;

        // Fetch latest manifest
        const manifestRes = await pb.collection('backup_manifest').getList(1, 1, {
          sort: '-created_at',
          $autoCancel: false
        });
        const latestManifest = manifestRes.items[0];

        const protectionRatio = totalLibrary > 0 ? (protectedRecordsCount / totalLibrary) * 100 : 0;
        
        let integrityStatus = 'green';
        if (protectionRatio < 100 && protectionRatio > 0) integrityStatus = 'yellow';
        if (protectionRatio === 0 && totalLibrary > 0) integrityStatus = 'red';

        setStats({
          totalLibrary,
          testDataCount,
          liveDataCount,
          protectedRecordsCount,
          protectedFilesCount,
          protectionRatio: protectionRatio.toFixed(1),
          integrityStatus,
          lastBackup: latestManifest ? new Date(latestManifest.created_at).toLocaleString() : 'Never',
          manifest: latestManifest
        });
      } catch (err) {
        console.error('Failed to fetch library status:', err);
        setError('Failed to load library statistics.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleDownloadManifest = () => {
    if (!stats?.manifest) return;
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(stats.manifest, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `backup_manifest_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-8 pt-24 max-w-7xl mx-auto space-y-8">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <AlertTriangle className="w-12 h-12 text-destructive mx-auto" />
          <h2 className="text-2xl font-semibold text-foreground">Status Unavailable</h2>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead title="Library Status | Prismara Admin" description="Music library protection and backup status." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Library Protection Status</h1>
            <p className="text-muted-foreground">Monitor data integrity and backup readiness.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`px-4 py-2 rounded-full border flex items-center gap-2 text-sm font-medium ${
              stats.integrityStatus === 'green' ? 'bg-green-500/10 border-green-500/20 text-green-500' :
              stats.integrityStatus === 'yellow' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500' :
              'bg-red-500/10 border-red-500/20 text-red-500'
            }`}>
              {stats.integrityStatus === 'green' ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
              {stats.integrityStatus === 'green' ? 'Fully Protected' :
               stats.integrityStatus === 'yellow' ? 'Partial Protection' : 'Unprotected'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border/50 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Records</CardTitle>
              <Database className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.totalLibrary}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.liveDataCount} Live / {stats.testDataCount} Test
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Protected Records</CardTitle>
              <Shield className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.protectedRecordsCount}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.protectionRatio}% Coverage
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Protected Files</CardTitle>
              <FileAudio className="w-4 h-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.protectedFilesCount}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Tracked media assets
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border/50 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Last Backup</CardTitle>
              <HardDrive className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg font-semibold text-foreground truncate">{stats.lastBackup}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Manifest Version: {stats.manifest?.manifest_version || 'N/A'}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-card border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Audit Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={() => setIsRecordsModalOpen(true)} 
                variant="outline" 
                className="w-full justify-start h-12"
              >
                <Shield className="w-4 h-4 mr-3 text-muted-foreground" />
                View Protected Records
              </Button>
              <Button 
                onClick={() => setIsFilesModalOpen(true)} 
                variant="outline" 
                className="w-full justify-start h-12"
              >
                <FileAudio className="w-4 h-4 mr-3 text-muted-foreground" />
                View Protected Files
              </Button>
              <Button 
                onClick={handleDownloadManifest} 
                variant="secondary" 
                className="w-full justify-start h-12"
                disabled={!stats.manifest}
              >
                <Download className="w-4 h-4 mr-3" />
                Download Backup Manifest
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-muted/30 border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">System Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  The protection system monitors the <code className="bg-background px-1 py-0.5 rounded">unified_music_library</code> collection. 
                  Records are classified as Live Data (curated tiers) or Test Data (user uploads/live sessions).
                </p>
                <p>
                  A 100% protection ratio indicates all library records have a corresponding entry in the audit trail. 
                  Files are tracked separately to ensure media assets are accounted for during backups.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <ProtectedRecordsModal 
        isOpen={isRecordsModalOpen} 
        onOpenChange={setIsRecordsModalOpen} 
      />
      
      <ProtectedFilesModal 
        isOpen={isFilesModalOpen} 
        onOpenChange={setIsFilesModalOpen} 
      />
    </div>
  );
};

export default MusicLibraryStatusPage;