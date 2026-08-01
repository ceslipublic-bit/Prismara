import React, { useState, useEffect } from 'react';
import { Bug, X, Activity, Database, Music, AlertTriangle } from 'lucide-react';
import { getRecentLogs } from '@/utils/debugLogger.js';
import pb from '@/lib/pocketbaseClient.js';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';

const DebugPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState([]);
  const [pbStatus, setPbStatus] = useState('checking');
  
  // Call hook unconditionally at top level
  const playerState = useAudioPlayer();

  useEffect(() => {
    if (!isOpen) return;
    
    const interval = setInterval(() => {
      setLogs(getRecentLogs());
      setPbStatus(pb.authStore.isValid ? 'Authenticated' : 'Connected (Guest)');
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 p-3 bg-card border border-border rounded-full shadow-lg hover:bg-accent transition-colors"
        aria-label="Open Debug Panel"
      >
        <Bug className="w-5 h-5 text-muted-foreground" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 max-h-[80vh] bg-card border border-border rounded-xl shadow-2xl flex flex-col overflow-hidden">
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/50">
        <div className="flex items-center gap-2">
          <Bug className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-sm">System Debug</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-accent rounded-md">
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <div className="p-4 overflow-y-auto custom-scrollbar flex-1 space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 bg-muted rounded-lg border border-border/50">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Activity className="w-3 h-3" /> Env
            </div>
            <div className="font-medium">{import.meta.env.MODE}</div>
          </div>
          <div className="p-2 bg-muted rounded-lg border border-border/50">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Database className="w-3 h-3" /> PB Status
            </div>
            <div className="font-medium truncate">{pbStatus}</div>
          </div>
          <div className="col-span-2 p-2 bg-muted rounded-lg border border-border/50">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Music className="w-3 h-3" /> Player State
            </div>
            <div className="font-medium truncate">
              {playerState?.currentTrack ? `Playing: ${playerState.currentTrack.title}` : 'Idle'}
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-muted-foreground mb-2 font-medium">
            <AlertTriangle className="w-3 h-3" /> Recent Logs
          </div>
          <div className="space-y-1.5">
            {logs.slice(0, 20).map((log, i) => (
              <div key={i} className={`p-2 rounded border text-xs font-mono break-words ${
                log.level === 'ERROR' ? 'bg-destructive/10 border-destructive/20 text-destructive' :
                log.level === 'WARN' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-600' :
                'bg-background border-border text-muted-foreground'
              }`}>
                <span className="opacity-50">[{log.timestamp.split('T')[1].split('.')[0]}]</span>{' '}
                <span className="font-bold">{log.level}</span>: {log.message}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebugPanel;