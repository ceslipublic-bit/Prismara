import React from 'react';
import { motion } from 'framer-motion';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RotateCcw, Clock, Zap, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useAudioPlayer } from '@/contexts/AudioPlayerContext.jsx';

const LyricsSyncSettings = () => {
  const { 
    syncOffset, 
    setSyncOffset, 
    updateSyncOffset, 
    lyricsFormat, 
    setLyricsFormat,
    syncStatus 
  } = useAudioPlayer();

  const getStatusIcon = () => {
    switch(syncStatus) {
      case 'synced': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'slightly-off': return <Zap className="w-4 h-4 text-amber-500" />;
      case 'needs-adjustment': return <AlertTriangle className="w-4 h-4 text-rose-500" />;
      default: return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusText = () => {
    switch(syncStatus) {
      case 'synced': return 'Perfectly synced';
      case 'slightly-off': return 'Slightly offset';
      case 'needs-adjustment': return 'Needs adjustment';
      default: return 'Unsynced / Auto';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-black/30 border-b border-border/50 p-5 space-y-5 overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
          Sync Configuration
          <span className="flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded-full border border-white/5 normal-case tracking-normal font-medium text-[10px]">
            {getStatusIcon()} {getStatusText()}
          </span>
        </h4>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setSyncOffset(0)}
          className="h-7 text-xs px-3 hover:bg-white/10"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" /> Reset
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Timing Offset</span>
            <span className="font-mono font-medium text-primary">
              {syncOffset > 0 ? '+' : ''}{syncOffset}ms
            </span>
          </div>
          <Slider 
            value={[syncOffset]} 
            onValueChange={([val]) => setSyncOffset(val)} 
            min={-2000} 
            max={2000} 
            step={50}
            className="py-2"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <Button variant="outline" size="sm" onClick={() => updateSyncOffset(-500)} className="h-8 text-xs bg-white/5 border-white/10">-500ms</Button>
          <Button variant="outline" size="sm" onClick={() => updateSyncOffset(-100)} className="h-8 text-xs bg-white/5 border-white/10">-100ms</Button>
          <Button variant="outline" size="sm" onClick={() => updateSyncOffset(100)} className="h-8 text-xs bg-white/5 border-white/10">+100ms</Button>
          <Button variant="outline" size="sm" onClick={() => updateSyncOffset(500)} className="h-8 text-xs bg-white/5 border-white/10">+500ms</Button>
        </div>

        <div className="pt-2 border-t border-white/5">
          <label className="text-xs text-muted-foreground mb-2 block">Parse Format</label>
          <Select value={lyricsFormat} onValueChange={setLyricsFormat}>
            <SelectTrigger className="w-full h-8 text-xs bg-black/40 border-white/10">
              <SelectValue placeholder="Select format" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="auto">Auto-detect (Recommended)</SelectItem>
              <SelectItem value="plain">Plain Text (Ignore timestamps)</SelectItem>
              <SelectItem value="timestamp">Timestamps Only [MM:SS]</SelectItem>
              <SelectItem value="word">Word-Level Sync</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </motion.div>
  );
};

export default LyricsSyncSettings;