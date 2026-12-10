import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Sync canonical URL dynamically in SPA context
const canonicalEl = document.getElementById('canonical-link') as HTMLLinkElement | null;
if (canonicalEl && typeof window !== 'undefined') {
  canonicalEl.href = window.location.origin + window.location.pathname;
}

// Listen for Google Maps auth/quota events safely
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
