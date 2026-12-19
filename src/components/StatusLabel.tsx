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
      className: 'bg-blue-50 text-[#0A4D92]',
      icon: <ClipboardList className="w-3.5 h-3.5" />,
    },
    CONFIRMED: {
      label: 'Confirmed',
      className: 'bg-indigo-50 text-indigo-700',
      icon: <Clock className="w-3.5 h-3.5" />,
    },
    PACKED: {
      label: 'Packed',
      className: 'bg-amber-50 text-amber-800',
      icon: <PackageCheck className="w-3.5 h-3.5" />,
    },
    OUT_FOR_DELIVERY: {
      label: 'Out for Delivery',
      className: 'bg-teal-50 text-[#0D7377]',
      icon: <Truck className="w-3.5 h-3.5" />,
    },
    DELIVERED: {
      label: 'Delivered',
      className: 'bg-green-50 text-[#16A34A]',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
    CANCELLED: {
      label: 'Cancelled',
      className: 'bg-red-50 text-[#DC2626]',
      icon: <XCircle className="w-3.5 h-3.5" />,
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
          <CheckCircle2 className="w-3.5 h-3.5" />
          Paid (Test UPI)
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 whitespace-nowrap">
        <Clock className="w-3.5 h-3.5" />
        UPI Pending Check
      </span>
    );
  }

  if (status === 'CASH_COLLECTED') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A] whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5" />
        COD Cash Collected
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F57C00] whitespace-nowrap">
      Cash on Delivery
    </span>
  );
};
