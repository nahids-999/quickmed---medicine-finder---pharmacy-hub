import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Building2,
  MapPin,
  Truck,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Phone,
  User,
  ArrowLeft,
  AlertCircle,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DeliveryType } from '../types';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartSubtotal,
    getCartTotal,
    placeOrder,
    showToast,
    selectedLocation,
    currentUser,
  } = useApp();

  // Checkout form state (prefill from currentUser if available)
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState(currentUser?.primaryAddress || '');
  const [deliveryType, setDeliveryType] = useState<DeliveryType>('delivery');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Group cart items by pharmacy
  const pharmacyGroups = cart.reduce((groups, item) => {
    const pId = item.pharmacy.id;
    if (!groups[pId]) {
      groups[pId] = {
        pharmacy: item.pharmacy,
        items: [],
      };
    }
    groups[pId].items.push(item);
    return groups;
  }, {} as Record<string, { pharmacy: any; items: typeof cart }>);

  const subtotal = getCartSubtotal();
  const total = getCartTotal();

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim()) {
      showToast('Name Required', 'Please provide your full name for order dispatch.', 'error');
      return;
    }
    if (!customerPhone.trim()) {
      showToast('Phone Number Required', 'Please provide a contact phone number.', 'error');
      return;
    }
    if (deliveryType === 'delivery' && !deliveryAddress.trim()) {
      showToast('Delivery Address Required', 'Please provide your full delivery address.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Place order for each pharmacy group if multiple, or single primary
      const primaryGroup = Object.values(pharmacyGroups)[0];
      if (!primaryGroup) return;

      const order = placeOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        deliveryAddress: deliveryType === 'delivery' ? deliveryAddress.trim() : `Self-Pickup at ${primaryGroup.pharmacy.name}`,
        deliveryType,
        specialInstructions: specialInstructions.trim(),
        paymentMethod,
        pharmacyId: primaryGroup.pharmacy.id,
      });

      setIsSubmitting(false);

      if (order) {
        navigate(`/order-confirmation/${order.id}`);
      }
    }, 600);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center shadow-xs">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900">Your Cart is Empty</h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto font-normal">
            You haven't added any medicines to your cart yet. Search our catalog to check availability at nearby pharmacies.
          </p>
        </div>
        <Link
          to="/medicines"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm shadow-blue-500/20 transition"
        >
          <span>Browse Available Medicines</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <ShoppingBag className="w-7 h-7 text-blue-600" />
            <span>Shopping Cart & Checkout</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Review your selected medicines and complete your order details.
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Col: Cart Items Grouped by Pharmacy */}
        <div className="lg:col-span-7 space-y-6">
          {Object.values(pharmacyGroups).map(({ pharmacy, items }) => (
            <div
              key={pharmacy.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4 overflow-hidden"
            >
              {/* Pharmacy group header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{pharmacy.name}</h3>
                    <p className="text-[11px] text-slate-500 font-medium">{pharmacy.address}</p>
                  </div>
                </div>

                <div className="text-right text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    <MapPin className="w-3 h-3" />
                    {pharmacy.distanceKm} km
                  </span>
                </div>
              </div>

              {/* Items in this pharmacy */}
              <div className="space-y-3">
                {items.map((cartItem) => (
                  <div
                    key={cartItem.medicine.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-slate-900 truncate">
                        {cartItem.medicine.name}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium">
                        Generic: {cartItem.medicine.genericName} • {cartItem.medicine.dosage}
                      </p>
                      <div className="text-xs font-bold text-blue-700 mt-1">
                        ${cartItem.unitPrice.toFixed(2)} / pack
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      {/* Quantity Controller */}
                      <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-xl border border-slate-200">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              cartItem.medicine.id,
                              pharmacy.id,
                              cartItem.quantity - 1
                            )
                          }
                          className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs transition"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-bold text-xs text-slate-900">
                          {cartItem.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              cartItem.medicine.id,
                              pharmacy.id,
                              cartItem.quantity + 1
                            )
                          }
                          className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs transition"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Total for item */}
                      <div className="text-right min-w-[65px]">
                        <span className="font-black text-sm text-slate-900">
                          ${(cartItem.unitPrice * cartItem.quantity).toFixed(2)}
                        </span>
                      </div>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(cartItem.medicine.id, pharmacy.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition"
                        title="Remove from cart"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery info footer for this pharmacy */}
              <div className="pt-2 text-xs text-slate-500 flex items-center justify-between">
                <span>Estimated store preparation time:</span>
                <span className="font-bold text-slate-700">~{pharmacy.minDeliveryMinutes} minutes</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Col: Customer Details & Order Placement Form */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-6 sticky top-20">
          <div>
            <h2 className="text-lg font-black text-slate-900">
              Delivery & Order Information
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Enter your details to confirm fulfillment.
            </p>
          </div>

          <form onSubmit={handleCheckout} className="space-y-4 text-xs sm:text-sm">
            
            {/* Delivery Type Option */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Order Fulfillment Option
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryType('delivery')}
                  className={`p-3 rounded-2xl border text-left transition flex items-center gap-2.5 ${
                    deliveryType === 'delivery'
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <div className="font-bold text-xs">Home Delivery</div>
                    <div className="text-[11px] text-slate-500">Delivered to door</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`p-3 rounded-2xl border text-left transition flex items-center gap-2.5 ${
                    deliveryType === 'pickup'
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <div className="font-bold text-xs">Self Pickup</div>
                    <div className="text-[11px] text-slate-500">Pick up at store</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Customer Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Recipient / Patient Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Contact Phone Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder="e.g. +1 (555) 782-9910"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Delivery Address */}
            {deliveryType === 'delivery' ? (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Delivery Street Address *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <textarea
                    required
                    rows={2}
                    placeholder="e.g. Apt 4B, 350 Riverside Ave, Downtown"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-medium">
                You can pick up your order directly from the selected pharmacy counter within 15-30 mins after placing it.
              </div>
            )}

            {/* Special Instructions */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Special Delivery / Pharmacist Note (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Call before arrival, leave at reception"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Payment Option (Prototype Demo)
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Cash on Delivery">Cash on Delivery (Pay upon arrival)</option>
                <option value="Card on Delivery">POS Card on Delivery</option>
                <option value="Pay at Store Desk">Pay at Store Counter</option>
              </select>
            </div>

            {/* Price Summary Breakdown */}
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal ({cart.length} unique meds):</span>
                <span className="font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>
                  Delivery Fee ({deliveryType === 'delivery' ? 'Standard Express' : 'Self Pickup'}):
                </span>
                <span className="font-bold">
                  ${(deliveryType === 'delivery' ? total - subtotal : 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between font-black text-base text-slate-900 pt-2 border-t border-blue-200">
                <span>Estimated Total:</span>
                <span className="text-blue-800">
                  ${(deliveryType === 'delivery' ? total : subtotal).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm shadow-blue-500/25 transition active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Processing Order...</span>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Place Pharmacy Order</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-slate-400 text-center leading-tight font-medium">
              By placing this order, you confirm you have consulted appropriate healthcare guidance.
            </p>
          </form>
        </div>

      </div>

    </div>
  );
};
