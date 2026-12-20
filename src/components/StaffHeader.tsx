import React from 'react';
import {Bell, Download, LogOut, RotateCcw, Volume2, VolumeX} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {BrandMark} from './BrandMark';

interface StaffHeaderProps {
  onOpenNotifications: () => void;
  unreadCount: number;
}

export const StaffHeader: React.FC<StaffHeaderProps> = ({
  onOpenNotifications,
  unreadCount,
}) => {
  const {
    currentUser,
    activeRole,
    logout,
    audioEnabled,
    setAudioEnabled,
    resetDemoData,
  } = useStore();
  const {isInstallable, isInstalled, install} = usePWAInstall();

  const isOwner = currentUser?.role === 'OWNER';

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div
        className={`mx-auto h-full px-4 flex items-center justify-between gap-3 ${
          activeRole === 'DELIVERER' ? 'max-w-[430px]' : 'max-w-6xl'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <BrandMark variant="compact-light" />
          <span className="hidden sm:inline-block h-5 w-px bg-[#E2E8F0]" aria-hidden="true" />
          <div className="hidden sm:block leading-tight min-w-0">
            <p className="text-xs font-bold text-[#1A2332] truncate">
              {isOwner ? 'Owner Dashboard' : 'Delivery Partner'}
            </p>
            <p className="text-[11px] text-[#64748B] truncate">Balaji Nagar, Nellore</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isInstalled && isInstallable && (
            <button
              type="button"
              onClick={install}
              className="royl-btn-press hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-semibold whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Install
            </button>
          )}

          <button
            type="button"
            onClick={() => setAudioEnabled(!audioEnabled)}
            title={audioEnabled ? 'Mute alert chimes' : 'Enable alert chimes'}
            aria-label={audioEnabled ? 'Mute alert chimes' : 'Enable alert chimes'}
            className="royl-btn-press inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#1A2332] hover:bg-[#EBF3FA]"
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#64748B]" />}
          </button>

          {isOwner && (
            <button
              type="button"
              onClick={resetDemoData}
              title="Reset demo catalog and orders"
              aria-label="Reset demo data"
              className="royl-btn-press hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#1A2332] hover:bg-[#EBF3FA]"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`Open notifications (${unreadCount} unread)`}
            className="royl-btn-press relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#1A2332] hover:bg-[#EBF3FA]"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C2410C] text-white text-[10px] font-bold flex items-center justify-center tabular-nums ring-2 ring-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={logout}
            className="royl-btn-press inline-flex items-center gap-1 h-9 px-3 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] hover:bg-red-50 hover:border-red-200 text-[#1A2332] hover:text-[#DC2626] text-xs font-semibold whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};
