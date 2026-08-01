import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App.jsx';
import '@/index.css';

console.log('App loaded at:', new Date().toISOString());

// CRITICAL: Clear build/version related storage
try {
  Object.keys(localStorage).forEach(key => {
    if (key.includes('build') || key.includes('version') || key.includes('cache')) {
      localStorage.removeItem(key);
    }
  });
  Object.keys(sessionStorage).forEach(key => {
    if (key.includes('build') || key.includes('version') || key.includes('cache')) {
      sessionStorage.removeItem(key);
    }
  });
} catch(e) {
  console.warn('Storage clear error:', e);
}

// CRITICAL: Unregister all Service Workers to prevent aggressive caching
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(registration => {
      registration.unregister();
      console.log('🔄 Service worker unregistered:', registration.scope);
    });
  });
}

// Clear all CacheStorage caches
if ('caches' in window) {
  caches.keys().then((names) => {
    for (let name of names) {
      caches.delete(name).then(success => {
        console.log('Cache deleted:', name, success);
      });
    }
  });
}

// Build-time pre-rendering (see apps/web/scripts/prerender.mjs) writes fully
// rendered markup into the SPA's #root before the JS bundle loads. When that
// markup is present, hydrate it in place instead of re-rendering from empty —
// this is what makes the pre-rendered HTML crawlable while React still takes
// over exactly as it does today. Plain client-side loads (dev server, or a
// route with no pre-rendered snapshot) fall back to a normal client render.
const container = document.getElementById('root');
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, <App />);
} else {
  ReactDOM.createRoot(container).render(<App />);
}