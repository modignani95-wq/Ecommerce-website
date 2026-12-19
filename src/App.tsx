import React, {useEffect, useMemo, useState} from 'react';
import {APIProvider} from '@vis.gl/react-google-maps';
import {AuthModal} from './components/AuthModal';
import {CustomerView} from './components/CustomerView';
import {DelivererView} from './components/DelivererView';
import {FigmaHubView} from './components/FigmaHubView';
import {NotificationsDrawer} from './components/NotificationsDrawer';
import {OfflineBanner} from './components/OfflineBanner';
import {OwnerView} from './components/OwnerView';
import {StaffHeader} from './components/StaffHeader';
import {ToastHost} from './components/ToastHost';
import {StoreProvider, useStore} from './context/StoreContext';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

const AppShell: React.FC = () => {
  const {activeRole, notifications} = useStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const unreadCount = useMemo(() => {
    if (activeRole === 'FIGMA') return notifications.filter((n) => !n.read).length;
    return notifications.filter(
      (n) => !n.read && (n.target_role === 'ALL' || n.target_role === activeRole)
    ).length;
  }, [notifications, activeRole]);

  const isStaff = activeRole === 'OWNER' || activeRole === 'DELIVERER' || activeRole === 'FIGMA';

  return (
    <div
      className={`min-h-screen text-[#1A2332] ${
        activeRole === 'CUSTOMER' || activeRole === 'DELIVERER'
          ? 'bg-[#EDF1F5]'
          : 'bg-[#F8F9FA]'
      }`}
    >
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {isStaff && (
        <StaffHeader
          unreadCount={unreadCount}
          onOpenNotifications={() => setDrawerOpen(true)}
        />
      )}

      <main>
        {activeRole === 'CUSTOMER' && (
          <CustomerView
            quotaExceeded={quotaExceeded}
            unreadCount={unreadCount}
            onOpenNotifications={() => setDrawerOpen(true)}
          />
        )}
        {activeRole === 'OWNER' && <OwnerView quotaExceeded={quotaExceeded} />}
        {activeRole === 'DELIVERER' && <DelivererView quotaExceeded={quotaExceeded} />}
        {activeRole === 'FIGMA' && <FigmaHubView />}
      </main>

      <AuthModal />
      <NotificationsDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <OfflineBanner />
      <ToastHost />
    </div>
  );
};

export default function App() {
  const shell = (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );

  if (!MAPS_API_KEY) {
    return shell;
  }

  return (
    <APIProvider apiKey={MAPS_API_KEY} region="IN" language="en">
      {shell}
    </APIProvider>
  );
}
