import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Navigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Shield, ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import SEOHead from '@/components/SEOHead.jsx';

const MusicLibraryProtectionPage = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState([]);
  const [processingId, setProcessingId] = useState(null);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const res = await pb.collection('unified_music_library').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setRecords(res);
    } catch (error) {
      console.error('Error fetching records:', error);
      toast.error('Failed to load records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      fetchRecords();
    }
  }, [currentUser]);

  if (currentUser?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const toggleProtection = async (record) => {
    if (!window.confirm(`Are you sure you want to ${record.protected_flag ? 'unprotect' : 'protect'} "${record.title}"?`)) {
      return;
    }

    setProcessingId(record.id);
    try {
      const newStatus = !record.protected_flag;
      await pb.collection('unified_music_library').update(record.id, {
        protected_flag: newStatus,
        last_modified: new Date().toISOString()
      }, { $autoCancel: false });

      // Log to audit trail
      await pb.collection('music_audit_trail').create({
        action: newStatus ? 'protected' : 'updated',
        record_id: record.id,
        record_type: 'unified_music_library',
        user_id: currentUser.id,
        timestamp: new Date().toISOString(),
        details: `Protection flag set to ${newStatus}`,
        is_destructive: !newStatus
      }, { $autoCancel: false });

      toast.success(`Record ${newStatus ? 'protected' : 'unprotected'} successfully`);
      fetchRecords();
    } catch (error) {
      console.error('Error updating protection:', error);
      toast.error('Failed to update protection status');
    } finally {
      setProcessingId(null);
    }
  };

  const bulkProtectAll = async () => {
    if (!window.confirm('Are you sure you want to protect ALL unprotected records? This may take a while.')) {
      return;
    }

    const unprotected = records.filter(r => !r.protected_flag);
    if (unprotected.length === 0) {
      toast.info('All records are already protected.');
      return;
    }

    setLoading(true);
    let successCount = 0;
    try {
      for (const record of unprotected) {
        await pb.collection('unified_music_library').update(record.id, {
          protected_flag: true,
          last_modified: new Date().toISOString()
        }, { $autoCancel: false });
        successCount++;
      }
      
      await pb.collection('music_audit_trail').create({
        action: 'protected',
        record_id: 'BULK',
        record_type: 'unified_music_library',
        user_id: currentUser.id,
        timestamp: new Date().toISOString(),
        details: `Bulk protected ${successCount} records`,
        is_destructive: false
      }, { $autoCancel: false });

      toast.success(`Successfully protected ${successCount} records`);
      fetchRecords();
    } catch (error) {
      console.error('Bulk protection error:', error);
      toast.error(`Process interrupted. Protected ${successCount} records before failing.`);
      fetchRecords();
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead title="Protection Layer | Prismara Admin" description="Manage music library protection status." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Protection Layer</h1>
            <p className="text-muted-foreground">Manage read-only flags and protection status for library assets.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={bulkProtectAll} variant="default" disabled={loading}>
              <ShieldCheck className="w-4 h-4 mr-2" /> Protect All Unprotected
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Protection Rules & Documentation</CardTitle>
              <CardDescription>Standard operating procedures for data integrity.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>
                <strong>Protected Flag:</strong> When enabled, records are considered immutable for standard operations. 
                Any changes require explicit admin override and are logged to the audit trail.
              </p>
              <p>
                <strong>Recovery Procedure:</strong> In event of data loss, consult the latest Backup Manifest. 
                Protected records have priority during restoration. Ensure checksums match before finalizing recovery.
              </p>
              <div className="p-4 bg-destructive/10 text-destructive rounded-md flex items-start gap-3 mt-4">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>Unprotecting a record marks it as vulnerable in the audit trail. Only unprotect records when actively modifying core metadata or replacing corrupted files.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Protected Records</p>
                <p className="text-3xl font-bold text-green-500">
                  {records.filter(r => r.protected_flag).length} <span className="text-lg text-muted-foreground font-normal">/ {records.length}</span>
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Vulnerable Records</p>
                <p className="text-3xl font-bold text-yellow-500">
                  {records.filter(r => !r.protected_flag).length}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {loading ? (
          <Skeleton className="h-96 rounded-xl w-full" />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Record Protection Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Modified</TableHead>
                      <TableHead>Backup Date</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {records.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{record.title}</TableCell>
                        <TableCell>
                          {record.protected_flag ? (
                            <Badge variant="default" className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-none flex w-fit items-center gap-1">
                              <ShieldCheck className="w-3 h-3" /> Protected
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-yellow-600 border-yellow-600/30 flex w-fit items-center gap-1">
                              <ShieldAlert className="w-3 h-3" /> Unprotected
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>{new Date(record.last_modified || record.updated).toLocaleDateString()}</TableCell>
                        <TableCell>{record.backup_date ? new Date(record.backup_date).toLocaleDateString() : 'Pending'}</TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant={record.protected_flag ? "outline" : "default"}
                            size="sm"
                            onClick={() => toggleProtection(record)}
                            disabled={processingId === record.id}
                          >
                            {processingId === record.id ? 'Processing...' : (record.protected_flag ? 'Unprotect' : 'Protect')}
                          </Button>
                        </TableCell>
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
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MusicLibraryProtectionPage;