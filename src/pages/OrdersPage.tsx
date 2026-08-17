import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  ShoppingBag,
  Clock,
  CheckCircle2,
  AlertCircle,
  Truck,
  ArrowRight,
  Filter
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OrderCard } from '../components/OrderCard';

export const OrdersPage: React.FC = () => {
  const { orders } = useApp();
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Delivered' | 'Cancelled'>('All');

  const filteredOrders = orders.filter((order) => {
    if (statusFilter === 'Active') {
      return order.status === 'Pending' || order.status === 'Confirmed' || order.status === 'Preparing' || order.status === 'Out for Delivery';
    }
    if (statusFilter === 'Delivered') return order.status === 'Delivered';
    if (statusFilter === 'Cancelled') return order.status === 'Cancelled';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-4 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
              <FileText className="w-3.5 h-3.5" />
              <span>Real-Time Prescription Tracking</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              My Orders & Receipts
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              View your pharmacy orders, track live dispatch milestones, and access itemized receipts.
            </p>
          </div>

          <Link
            to="/medicines"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm shadow-blue-500/20 transition self-start sm:self-auto"
          >
            <span>+ New Order</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1">
          {(['All', 'Active', 'Delivered', 'Cancelled'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                statusFilter === tab
                  ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab} ({
                tab === 'All'
                  ? orders.length
                  : tab === 'Active'
                  ? orders.filter(
                      (o) =>
                        o.status === 'Pending' ||
                        o.status === 'Confirmed' ||
                        o.status === 'Preparing' ||
                        o.status === 'Out for Delivery'
                    ).length
                  : orders.filter((o) => o.status === tab).length
              })
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-400 font-medium px-2">
          Total Spent: <strong className="text-slate-900 font-bold">${orders.reduce((sum, o) => sum + (o.status !== 'Cancelled' ? o.totalAmount : 0), 0).toFixed(2)}</strong>
        </span>
      </div>

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-lg font-bold text-slate-900">No Orders Found</h3>
            <p className="text-xs text-slate-500 font-normal">
              {statusFilter === 'All'
                ? "You haven't placed any pharmacy orders yet. Find a medicine in our catalog to get started."
                : `No orders with "${statusFilter}" status.`}
            </p>
          </div>
          <Link
            to="/medicines"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-blue-500/20"
          >
            <span>Search Available Medicines</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

    </div>
  );
};
