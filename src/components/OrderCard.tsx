import React, { useState } from 'react';
import {
  Package,
  Clock,
  Building2,
  CheckCircle2,
  AlertCircle,
  Truck,
  FileText,
  MapPin,
  ChevronRight,
  ShoppingBag,
  RotateCcw,
  X
} from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { useApp } from '../context/AppContext';
import { Modal } from './Modal';

interface OrderCardProps {
  order: Order;
  onReorder?: (order: Order) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onReorder }) => {
  const { updateOrderStatus, cancelOrder } = useApp();
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Pending':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          dot: 'bg-amber-500',
          icon: Clock,
        };
      case 'Confirmed':
        return {
          bg: 'bg-blue-50 text-blue-800 border-blue-200',
          dot: 'bg-blue-500',
          icon: CheckCircle2,
        };
      case 'Preparing':
        return {
          bg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
          dot: 'bg-indigo-500 animate-pulse',
          icon: Package,
        };
      case 'Out for Delivery':
        return {
          bg: 'bg-blue-50 text-blue-800 border-blue-200',
          dot: 'bg-blue-600 animate-bounce',
          icon: Truck,
        };
      case 'Delivered':
        return {
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          dot: 'bg-emerald-500',
          icon: CheckCircle2,
        };
      case 'Cancelled':
        return {
          bg: 'bg-rose-50 text-rose-800 border-rose-200',
          dot: 'bg-rose-500',
          icon: AlertCircle,
        };
      default:
        return {
          bg: 'bg-slate-100 text-slate-700 border-slate-200',
          dot: 'bg-slate-400',
          icon: Clock,
        };
    }
  };

  const statusConfig = getStatusBadge(order.status);
  const StatusIcon = statusConfig.icon;

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  const stages: OrderStatus[] = ['Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
  const currentStageIndex = stages.indexOf(order.status);

  const canCancel = order.status === 'Pending' || order.status === 'Confirmed';

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 p-5 overflow-hidden">
        {/* Header: Order number, date, status */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm sm:text-base text-slate-900">
                Order #{order.orderNumber}
              </span>
              <span className="text-xs text-slate-400 font-bold">
                • {formatDate(order.createdAt)}
              </span>
            </div>
            <div className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
              <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="font-bold">{order.pharmacyName}</span>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusConfig.bg}`}
          >
            <span className={`w-2 h-2 rounded-full ${statusConfig.dot}`} />
            <StatusIcon className="w-3.5 h-3.5" />
            <span>{order.status}</span>
          </div>
        </div>

        {/* Live Tracking Progress Bar (if active) */}
        {order.status !== 'Cancelled' && (
          <div className="py-4">
            <div className="grid grid-cols-4 gap-2 text-center">
              {stages.map((stage, idx) => {
                const isPassed = currentStageIndex >= idx;
                const isCurrent = currentStageIndex === idx;
                return (
                  <div key={stage} className="flex flex-col items-center">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mb-1 transition ${
                        isPassed
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-400'
                      } ${isCurrent ? 'ring-4 ring-blue-500/20' : ''}`}
                    >
                      {idx + 1}
                    </div>
                    <span
                      className={`text-[10px] leading-tight ${
                        isPassed ? 'font-bold text-blue-700' : 'text-slate-400 font-medium'
                      }`}
                    >
                      {stage}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Ordered items list preview */}
        <div className="py-2 space-y-2">
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-slate-50 border border-slate-100"
            >
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-[11px]">
                  {item.quantity}x
                </span>
                <span className="font-bold text-slate-800">{item.medicine.name}</span>
                <span className="text-slate-400 text-[11px]">({item.medicine.dosage})</span>
              </div>
              <span className="font-bold text-slate-900">
                ${(item.unitPrice * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Order footer: Summary & Actions */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs">
            <span className="text-slate-500">Total: </span>
            <span className="font-extrabold text-base text-slate-900">
              ${order.totalAmount.toFixed(2)}
            </span>
            <span className="text-[11px] font-semibold text-slate-400 ml-1.5">
              ({order.deliveryType === 'delivery' ? 'Home Delivery' : 'Store Pickup'})
            </span>
          </div>

          <div className="flex items-center gap-2">
            {canCancel && (
              <button
                type="button"
                onClick={() => setCancelModalOpen(true)}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition"
              >
                Cancel Order
              </button>
            )}

            <button
              type="button"
              onClick={() => setReceiptModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition"
            >
              <FileText className="w-3.5 h-3.5 text-slate-500" />
              <span>View Receipt</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full Order Receipt Modal */}
      <Modal
        isOpen={receiptModalOpen}
        onClose={() => setReceiptModalOpen(false)}
        title={`Order Receipt #${order.orderNumber}`}
        subtitle={`Placed on ${formatDate(order.createdAt)}`}
        maxWidth="md"
      >
        <div className="space-y-4 text-xs sm:text-sm">
          {/* Pharmacy and Customer info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Fulfilling Pharmacy
              </div>
              <div className="font-bold text-slate-900 mt-0.5">{order.pharmacyName}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Customer Details
              </div>
              <div className="font-bold text-slate-900 mt-0.5">{order.customerName}</div>
              <div className="text-xs text-slate-500">{order.customerPhone}</div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {order.deliveryType === 'delivery' ? 'Delivery Address' : 'Pickup Instructions'}
            </div>
            <div className="text-slate-800 font-medium mt-1 flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>{order.deliveryAddress}</span>
            </div>
            {order.specialInstructions && (
              <div className="text-xs text-slate-500 italic mt-1 pl-5.5">
                Note: "{order.specialInstructions}"
              </div>
            )}
          </div>

          {/* Itemized Table */}
          <div>
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Itemized Medicines
            </div>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 bg-white"
                >
                  <div>
                    <div className="font-bold text-slate-800">{item.medicine.name}</div>
                    <div className="text-xs text-slate-500">
                      Generic: {item.medicine.genericName} • ${item.unitPrice.toFixed(2)} x {item.quantity}
                    </div>
                  </div>
                  <div className="font-extrabold text-slate-900">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-100 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600 font-medium">
              <span>Items Subtotal:</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600 font-medium">
              <span>Delivery Fee:</span>
              <span>${order.deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-extrabold text-sm text-slate-900 pt-1.5 border-t border-blue-200">
              <span>Total Paid / Payable:</span>
              <span className="text-blue-600">${order.totalAmount.toFixed(2)}</span>
            </div>
            <div className="text-[11px] text-slate-500 pt-1">
              Payment Method: <span className="font-bold text-slate-700">{order.paymentMethod}</span>
            </div>
          </div>

          {/* Close */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setReceiptModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-900 transition"
            >
              Done
            </button>
          </div>
        </div>
      </Modal>

      {/* Cancel Order Confirmation Modal */}
      <Modal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        title="Cancel Order?"
        subtitle={`Are you sure you want to cancel order #${order.orderNumber}?`}
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600">
            This will notify {order.pharmacyName} and cancel your fulfillment request.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setCancelModalOpen(false)}
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Keep Order
            </button>
            <button
              type="button"
              onClick={() => {
                cancelOrder(order.id);
                setCancelModalOpen(false);
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition"
            >
              Yes, Cancel Order
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
