import React from 'react';
import ReactDOM from 'react-dom/client';
import { Capacitor } from '@capacitor/core';
import { App } from './App';
import './index.css';

const isNativeApp = Capacitor.isNativePlatform();

// Native Capacitor builds bundle assets directly on disk; skip SW registration there.
if (isNativeApp) {
  window.addEventListener('load', () => {
    window.dispatchEvent(new CustomEvent('codequest:offline-ready'));
  });
} else if ('serviceWorker' in navigator && import.meta.env.PROD) {
  // Register and track PWA Service Worker readiness for full offline web support
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => {
        if (reg.active) {
          window.dispatchEvent(new CustomEvent('codequest:offline-ready'));
        }
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'activated') {
              window.dispatchEvent(new CustomEvent('codequest:offline-ready'));
            }
          });
        });
      })
      .catch(() => {
        // Ignore registration errors in restricted preview sandboxes
      });
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
