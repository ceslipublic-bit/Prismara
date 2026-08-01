const MAX_LOGS = 100;
const logs = [];

export const logDebug = (level, message, data = null) => {
  const timestamp = new Date().toISOString();
  const logEntry = { timestamp, level: level.toUpperCase(), message, data };
  
  logs.unshift(logEntry);
  if (logs.length > MAX_LOGS) {
    logs.pop();
  }

  const formattedMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
  
  switch (level.toUpperCase()) {
    case 'ERROR':
      console.error(formattedMessage, data || '');
      break;
    case 'WARN':
      console.warn(formattedMessage, data || '');
      break;
    case 'INFO':
    case 'FETCH':
    case 'LIFECYCLE':
    default:
      console.log(formattedMessage, data || '');
      break;
  }
};

export const getRecentLogs = () => [...logs];