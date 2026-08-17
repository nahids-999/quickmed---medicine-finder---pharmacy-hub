import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Package,
  Building2,
  MapPin,
  Clock,
  Truck,
  ArrowRight,
  ShoppingBag,
  FileText,
  Bell,
  Calendar
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OrderStatus } from '../types';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders } = useApp();

  const order = orders.find((o) => o.id === orderId) || orders[0];

  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  }, []);

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Order Not Found</h2>
        <Link to="/orders" className="text-teal-600 font-semibold hover:underline">
          View your orders
        </Link>
      </div>
    );
  }

  const stages: OrderStatus[] = ['Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
  const currentStageIndex = stages.indexOf(order.status);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      
      {/* Success Badge Banner */}
      <div className="bg-gradient-to-b from-emerald-500/10 to-blue-500/5 rounded-3xl border border-emerald-200/80 p-6 sm:p-8 text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-emerald-600 text-white mx-auto flex items-center justify-center shadow-lg shadow-emerald-600/30 animate-in zoom-in-75 duration-200">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Order Successfully Placed!
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto font-normal">
          Thank you, <strong className="text-slate-900">{order.customerName}</strong>. Your prescription order has been received by <strong className="text-blue-700">{order.pharmacyName}</strong>.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-800 shadow-xs">
          <span>Order ID:</span>
          <span className="text-blue-700 font-mono font-black">{order.orderNumber}</span>
        </div>
      </div>

      {/* Interactive Status Timeline */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="font-bold text-sm sm:text-base text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>Live Order Status</span>
          </h3>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            Est. Fulfillment: {order.estimatedDeliveryTime}
          </span>
        </div>

        <div className="py-2">
          <div className="grid grid-cols-4 gap-2 text-center">
            {stages.map((stage, idx) => {
              const isPassed = currentStageIndex >= idx;
              const isCurrent = currentStageIndex === idx;
              return (
                <div key={stage} className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 transition ${
                      isPassed
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-400'
                    } ${isCurrent ? 'ring-4 ring-blue-500/20' : ''}`}
                  >
                    {idx + 1}
                  </div>
                  <span
                    className={`text-[11px] leading-tight ${
                      isPassed ? 'font-bold text-blue-800' : 'text-slate-400 font-medium'
                    }`}
                  >
                    {stage}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-slate-500 text-center bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-medium">
          {order.deliveryType === 'delivery'
            ? 'The pharmacy is preparing your medicines for dispatch to your address.'
            : 'Your order is being assembled. You can collect it from the store counter.'}
        </p>
      </div>

      {/* Order Details & Summary Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-6">
        
        {/* Pharmacy info */}
        <div className="flex items-start justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600 text-white shrink-0 mt-0.5">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">
                Fulfilling Partner
              </div>
              <h4 className="font-bold text-sm text-slate-900">{order.pharmacyName}</h4>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 font-medium">
                <MapPin className="w-3 h-3 text-blue-600" />
                <span>{order.deliveryAddress}</span>
              </p>
            </div>
          </div>
          <div className="text-right text-xs">
            <span className="font-bold text-slate-700 block">
              {order.deliveryType === 'delivery' ? 'Home Delivery' : 'In-Store Pickup'}
            </span>
          </div>
        </div>

        {/* Ordered items */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Ordered Medications ({order.items.length} items)
          </h4>
          <div className="divide-y divide-slate-100">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900">{item.medicine.name}</span>
                  <div className="text-slate-500 text-[11px] font-medium">
                    Generic: {item.medicine.genericName} • ${item.unitPrice.toFixed(2)} x {item.quantity}
                  </div>
                </div>
                <div className="font-black text-sm text-slate-900">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-1.5 text-xs">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal:</span>
            <span className="font-bold">${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Delivery Fee:</span>
            <span className="font-bold">${order.deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-black text-sm text-slate-900 pt-2 border-t border-blue-200">
            <span>Total:</span>
            <span className="text-blue-800">${order.totalAmount.toFixed(2)}</span>
          </div>
          <div className="text-[11px] text-slate-500 pt-1 font-medium">
            Payment Method: <span className="font-bold text-slate-700">{order.paymentMethod}</span>
          </div>
        </div>

        {/* Quick actions for user */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Link
            to="/orders"
            className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm shadow-blue-500/20 transition"
          >
            <FileText className="w-4 h-4" />
            <span>View All Orders</span>
          </Link>

          <Link
            to="/reminders"
            className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition"
          >
            <Bell className="w-4 h-4 text-blue-600" />
            <span>Set Dose Reminder for Order</span>
          </Link>
        </div>

      </div>

    </div>
  );
};
