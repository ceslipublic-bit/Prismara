import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Navigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Download, RefreshCw, Database, Shield, FileAudio, Activity } from 'lucide-react';
import { toast } from 'sonner';
import SEOHead from '@/components/SEOHead.jsx';

const MusicLibraryAuditPage = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState([]);
  const [auditTrail, setAuditTrail] = useState([]);
  const [stats, setStats] = useState({
    totalRecords: 0,
    protectedRecords: 0,
    totalUploads: 0,
    lastBackup: 'Never'
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch library records
      const libraryRes = await pb.collection('unified_music_library').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setRecords(libraryRes);

      // Fetch audit trail
      const auditRes = await pb.collection('music_audit_trail').getList(1, 50, {
        sort: '-created',
        $autoCancel: false
      });
      setAuditTrail(auditRes.items);

      // Fetch latest manifest for backup date
      const manifestRes = await pb.collection('backup_manifest').getList(1, 1, {
        sort: '-created_at',
        $autoCancel: false
      });

      // Calculate stats
      const protectedCount = libraryRes.filter(r => r.protected_flag).length;
      const uploadsCount = libraryRes.filter(r => r.source === 'uploaded').length;

      setStats({
        totalRecords: libraryRes.length,
        protectedRecords: protectedCount,
        totalUploads: uploadsCount,
        lastBackup: manifestRes.items.length > 0 ? new Date(manifestRes.items[0].created_at).toLocaleString() : 'Never'
      });

    } catch (error) {
      console.error('Error fetching audit data:', error);
      toast.error('Failed to load audit data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      fetchData();
    }
  }, [currentUser]);

  if (currentUser?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const exportData = (format) => {
    try {
      let dataStr = '';
      let fileName = `library_audit_${new Date().toISOString().split('T')[0]}`;

      if (format === 'json') {
        dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
        fileName += '.json';
      } else if (format === 'csv') {
        const headers = ['ID', 'Title', 'Artist', 'Source', 'Protected', 'Created'];
        const rows = records.map(r => [
          r.id,
          `"${r.title || ''}"`,
          `"${r.artist || ''}"`,
          r.source,
          r.protected_flag,
          r.created
        ]);
        const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
        dataStr = "data:text/csv;charset=utf-8," + encodeURIComponent(csvContent);
        fileName += '.csv';
      }

      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", fileName);
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
      toast.success(`Exported as ${format.toUpperCase()}`);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export data');
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead title="Library Audit | Prismara Admin" description="Comprehensive music library audit dashboard." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Library Audit</h1>
            <p className="text-muted-foreground">Comprehensive overview of library integrity and history.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => exportData('csv')}>
              <Download className="w-4 h-4 mr-2" /> CSV
            </Button>
            <Button variant="outline" onClick={() => exportData('json')}>
              <Download className="w-4 h-4 mr-2" /> JSON
            </Button>
            <Button onClick={fetchData} disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
            </div>
            <Skeleton className="h-96 rounded-xl" />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Records</CardTitle>
                  <Database className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.totalRecords}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Protected Records</CardTitle>
                  <Shield className="w-4 h-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.protectedRecords}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Uploads</CardTitle>
                  <FileAudio className="w-4 h-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.totalUploads}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Last Backup</CardTitle>
                  <Activity className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-lg font-semibold truncate">{stats.lastBackup}</div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Table */}
            <Card>
              <CardHeader>
                <CardTitle>Library Records</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Artist</TableHead>
                        <TableHead>Source</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {records.slice(0, 10).map((record) => (
                        <TableRow key={record.id}>
                          <TableCell className="font-medium">{record.title}</TableCell>
                          <TableCell>{record.artist || 'Unknown'}</TableCell>
                          <TableCell className="capitalize">{record.source}</TableCell>
                          <TableCell>
                            {record.protected_flag ? (
                              <Badge variant="default" className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-none">Protected</Badge>
                            ) : (
                              <Badge variant="secondary">Standard</Badge>
                            )}
                          </TableCell>
                          <TableCell>{new Date(record.created).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))}
                      {records.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No records found.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
                {records.length > 10 && (
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Showing 10 of {records.length} records. Export to view all.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Audit Trail */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Audit Trail</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {auditTrail.length > 0 ? auditTrail.map((log) => (
                    <div key={log.id} className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
                      <div className="mt-1">
                        <Activity className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">
                          <span className="capitalize text-primary">{log.action}</span> on {log.record_type || 'record'} ({log.record_id})
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(log.timestamp || log.created).toLocaleString()} • User: {log.user_id || 'System'}
                        </p>
                        {log.details && <p className="text-xs mt-2 text-foreground/80">{log.details}</p>}
                      </div>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground text-center py-4">No recent audit logs.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicLibraryAuditPage;