import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

// Sync canonical, og:url, and JSON-LD url with the active domain (.com or .com.np)
if (typeof window !== 'undefined' && window.location.origin) {
  const origin = window.location.origin;
  const currentUrl = origin + window.location.pathname;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', currentUrl);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', currentUrl);
  const ld = document.getElementById('hotel-jsonld');
  if (ld) {
    try {
      const data = JSON.parse(ld.textContent || '{}') as Record<string, unknown>;
      data.url = `${origin}/`;
      ld.textContent = JSON.stringify(data);
    } catch {
      // Ignore malformed JSON-LD
    }
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
