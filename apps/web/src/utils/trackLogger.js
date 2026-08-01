export const logTrackEvent = (type, details) => {
  try {
    const logs = getTrackLogs();
    const newLog = {
      timestamp: new Date().toISOString(),
      type,
      ...details
    };
    
    logs.unshift(newLog);
    
    // Keep only last 100 entries
    if (logs.length > 100) {
      logs.length = 100;
    }
    
    localStorage.setItem('qs_track_logs', JSON.stringify(logs));
    console.log(`[TrackLogger] ${type}:`, details);
  } catch (e) {
    console.error('Failed to write track log', e);
  }
};

export const getTrackLogs = () => {
  try {
    const logs = localStorage.getItem('qs_track_logs');
    return logs ? JSON.parse(logs) : [];
  } catch (e) {
    return [];
  }
};

export const exportTrackLogs = () => {
  const logs = getTrackLogs();
  const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `track_logs_${new Date().toISOString()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const clearTrackLogs = () => {
  localStorage.removeItem('qs_track_logs');
};