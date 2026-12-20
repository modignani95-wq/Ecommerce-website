import {lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const DesignSystemApp = lazy(() => import('./design-studio/DesignSystemApp.tsx'));

const isDesignStudio = import.meta.env.MODE === 'design-system';

if (isDesignStudio) {
  document.title = 'ROYL Design System & Figma Flow Studio';
}

// Tier 1 Google Maps Platform quota & auth failure defense (Demo Key setup).
(window as unknown as {gm_authFailure?: () => void}).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

createRoot(document.getElementById('root')!).render(
  isDesignStudio ? (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center text-sm font-semibold text-[#475569]">
          Loading ROYL Design System Studio...
        </div>
      }
    >
      <DesignSystemApp />
    </Suspense>
  ) : (
    <App />
  )
);
