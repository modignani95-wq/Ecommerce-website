import React from 'react';
import {AlertTriangle, Bell, CheckCheck, CheckCircle2, Info, X, XCircle} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {formatRelative} from '../utils/format';

interface NotificationsDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({open, onClose}) => {
  const {notifications, activeRole, markNotificationRead, markAllNotificationsRead} = useStore();
  if (!open) return null;

  const filtered =
    activeRole === 'FIGMA'
      ? notifications
      : notifications.filter((n) => n.target_role === 'ALL' || n.target_role === activeRole);

  const unread = filtered.filter((n) => !n.read).length;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#1A2332]/40 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className="relative w-full max-w-[430px] bg-white h-full shadow-2xl border-l border-[#E2E8F0] flex flex-col animate-slide-in-right"
        aria-label="Notifications"
      >
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#1A2332]">
              {activeRole === 'CUSTOMER'
                ? 'Order Updates'
                : `Alerts (${activeRole === 'FIGMA' ? 'All Views' : activeRole})`}
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
              {activeRole === 'CUSTOMER'
                ? `${unread} unread ${unread === 1 ? 'update' : 'updates'}`
                : `${unread} unread · Live cross-tab sync`}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {unread > 0 && (
              <button
                type="button"
                onClick={() => markAllNotificationsRead(activeRole)}
                className="royl-btn-press inline-flex items-center gap-1 text-xs font-semibold text-[#0A4D92] bg-[#EBF3FA] hover:bg-[#DCE9F6] px-3 py-1.5 rounded-full whitespace-nowrap"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                Mark all
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="royl-btn-press w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#475569] hover:text-[#1A2332] inline-flex items-center justify-center"
              aria-label="Close alerts"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] flex items-center justify-center mb-3">
                <Bell className="w-6 h-6 text-[#64748B]" />
              </div>
              <p className="text-sm font-bold text-[#1A2332]">
                {activeRole === 'CUSTOMER' ? 'No order updates yet' : 'No alerts yet'}
              </p>
              <p className="text-xs text-[#64748B] mt-1 max-w-[260px]">
                {activeRole === 'CUSTOMER'
                  ? 'Confirmation, packing, and delivery updates for your orders will appear here.'
                  : 'Order transitions and cash confirmations will appear here immediately.'}
              </p>
            </div>
          ) : (
            filtered.map((n) => {
              const iconWrap =
                n.type === 'SUCCESS'
                  ? 'bg-green-50 text-[#15803D]'
                  : n.type === 'WARNING'
                    ? 'bg-amber-50 text-[#92400E]'
                    : n.type === 'DANGER'
                      ? 'bg-red-50 text-[#DC2626]'
                      : 'bg-[#EBF3FA] text-[#0A4D92]';

              const icon =
                n.type === 'SUCCESS' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : n.type === 'WARNING' ? (
                  <AlertTriangle className="w-4 h-4" />
                ) : n.type === 'DANGER' ? (
                  <XCircle className="w-4 h-4" />
                ) : (
                  <Info className="w-4 h-4" />
                );

              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => markNotificationRead(n.id)}
                  className={`royl-btn-press w-full text-left p-3.5 rounded-2xl border flex items-start gap-3 ${
                    n.read
                      ? 'bg-white border-[#E2E8F0] hover:bg-[#F8F9FA]'
                      : 'bg-[#EBF3FA]/55 border-[#C7DCF0] hover:bg-[#EBF3FA]'
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 mt-0.5 ${iconWrap}`}
                  >
                    {icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-[#1A2332] leading-snug">
                        {n.title}
                      </p>
                      <span className="text-[11px] text-[#64748B] whitespace-nowrap shrink-0 tabular-nums">
                        {formatRelative(n.created_at)}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">{n.body}</p>
                    <p className="text-[11px] text-[#64748B] mt-1.5">
                      {activeRole === 'CUSTOMER' ? (
                        <>
                          {n.order_id ? `#${n.order_id}` : 'Store update'}
                          {!n.read ? ' · Unread' : ''}
                        </>
                      ) : (
                        <>
                          Role: {n.target_role}
                          {n.order_id ? ` · #${n.order_id}` : ''}
                          {!n.read ? ' · Unread' : ''}
                        </>
                      )}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
