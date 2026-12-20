import React from 'react';
import {CheckCircle2, Clock, PackageCheck, Truck, XCircle, ClipboardList} from 'lucide-react';
import type {OrderStatus, PaymentMethod, PaymentStatus} from '../types/royl';

export const OrderStatusBadge: React.FC<{status: OrderStatus}> = ({status}) => {
  const config: Record<
    OrderStatus,
    {label: string; className: string; icon: React.ReactNode}
  > = {
    PLACED: {
      label: 'Placed',
      className: 'bg-[#EBF3FA] text-[#0A4D92] ring-1 ring-inset ring-[#0A4D92]/15',
      icon: <ClipboardList className="w-3.5 h-3.5 shrink-0" />,
    },
    CONFIRMED: {
      label: 'Confirmed',
      className: 'bg-indigo-50 text-indigo-800 ring-1 ring-inset ring-indigo-700/15',
      icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
    },
    PACKED: {
      label: 'Packed',
      className: 'bg-[#FEF5E3] text-[#92400E] ring-1 ring-inset ring-amber-700/15',
      icon: <PackageCheck className="w-3.5 h-3.5 shrink-0" />,
    },
    OUT_FOR_DELIVERY: {
      label: 'Out for Delivery',
      className: 'bg-[#E6F4F4] text-[#0D7377] ring-1 ring-inset ring-[#0D7377]/15',
      icon: <Truck className="w-3.5 h-3.5 shrink-0" />,
    },
    DELIVERED: {
      label: 'Delivered',
      className: 'bg-green-50 text-[#15803D] ring-1 ring-inset ring-green-700/15',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
    CANCELLED: {
      label: 'Cancelled',
      className: 'bg-red-50 text-[#DC2626] ring-1 ring-inset ring-red-700/15',
      icon: <XCircle className="w-3.5 h-3.5 shrink-0" />,
    },
  };

  const c = config[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${c.className}`}
    >
      {c.icon}
      {c.label}
    </span>
  );
};

export const PaymentSummaryText: React.FC<{
  method: PaymentMethod;
  status: PaymentStatus;
}> = ({method, status}) => {
  if (method === 'DUMMY_UPI') {
    if (status === 'PAID') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D7377] whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          Paid (Test UPI)
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#92400E] whitespace-nowrap">
        <Clock className="w-3.5 h-3.5 shrink-0" />
        UPI Pending Check
      </span>
    );
  }

  if (status === 'CASH_COLLECTED') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        COD Cash Collected
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] whitespace-nowrap">
      Cash on Delivery
    </span>
  );
};
