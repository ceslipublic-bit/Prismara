import React, { useState, useEffect } from 'react';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';
import { 
  clearAllStorage, 
  getDbTrackCount, 
  getCachedTrackCount, 
  logCacheStatus 
} from '@/utils/cacheManager.js';
import { Button } from '@/components/ui/button';
import { Database, HardDrive, RefreshCw, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const CacheDebugPanel = ({ onRefreshDatabase }) => {
  const { queue, resetQueue, clearAllCache } = useAudioPlayer();
  
  const [dbCount, setDbCount] = useState(0);
  const [cachedCount, setCachedCount] = useState(0);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const updateStats = async () => {
    const freshDbCount = await getDbTrackCount();
    const freshCachedCount = getCachedTrackCount();
    
    setDbCount(freshDbCount);
    setCachedCount(freshCachedCount);
    
    logCacheStatus(freshDbCount, queue.length, freshCachedCount);
  };

  // Auto-update every 2 seconds
  useEffect(() => {
    updateStats();
    const interval = setInterval(updateStats, 2000);
    return () => clearInterval(interval);
  }, [queue.length]);

  const handleClearCache = () => {
    clearAllCache();
    updateStats();
  };

  const handleRefreshDb = async () => {
    if (onRefreshDatabase) {
      await onRefreshDatabase();
    }
    setLastRefresh(new Date());
    updateStats();
  };

  const handleResetQueue = () => {
    resetQueue();
    updateStats();
  };

  return (
    <div className="fixed top-28 right-4 z-50 w-80 glass-panel border border-white/10 bg-background/90 backdrop-blur-xl rounded-xl p-4 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
        <h3 className="text-xs font-display font-bold uppercase tracking-widest text-accent flex items-center gap-2">
          <Database className="w-3 h-3" />
          Cache Status
        </h3>
        <span className="text-[10px] text-muted-foreground tabular-nums">
          {format(lastRefresh, 'HH:mm:ss')}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-medium">Tracks in Database</span>
          <span className="text-sm font-bold text-foreground tabular-nums">{dbCount}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-medium">Tracks in Queue</span>
          <span className="text-sm font-bold text-foreground tabular-nums">{queue.length}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-medium">Cached locally</span>
          <span className="text-sm font-bold text-foreground tabular-nums flex items-center gap-1">
            <HardDrive className="w-3 h-3 text-muted-foreground" />
            {cachedCount}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button 
          variant="secondary" 
          size="sm" 
          onClick={handleRefreshDb}
          className="text-[10px] uppercase tracking-widest h-8 rounded-md"
        >
          <RefreshCw className="w-3 h-3 mr-2" />
          Refresh DB
        </Button>
        <Button 
          variant="secondary" 
          size="sm" 
          onClick={handleResetQueue}
          className="text-[10px] uppercase tracking-widest h-8 rounded-md"
        >
          Reset Queue
        </Button>
        <Button 
          variant="destructive" 
          size="sm" 
          onClick={handleClearCache}
          className="col-span-2 text-[10px] uppercase tracking-widest h-8 rounded-md bg-destructive/20 text-destructive hover:bg-destructive hover:text-destructive-foreground border border-destructive/30"
        >
          <Trash2 className="w-3 h-3 mr-2" />
          Clear All Cache
        </Button>
      </div>
    </div>
  );
};

export default CacheDebugPanel;