import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Pill,
  MapPin,
  CheckCircle2,
  XCircle,
  Building2,
  ChevronRight,
  ShoppingCart,
  Clock,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Medicine } from '../types';
import { useApp } from '../context/AppContext';
import { Modal } from './Modal';

interface MedicineCardProps {
  medicine: Medicine;
  onSelect?: () => void;
}

export const MedicineCard: React.FC<MedicineCardProps> = ({ medicine }) => {
  const navigate = useNavigate();
  const { getMedicineAvailability, addToCart } = useApp();
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string>('');
  const [orderQty, setOrderQty] = useState(1);

  const availabilityList = getMedicineAvailability(medicine.id);
  const availablePharmacies = availabilityList.filter((a) => a.isAvailable && a.stockQuantity > 0);
  const isAvailableAnywhere = availablePharmacies.length > 0;

  // Nearest pharmacy that has it in stock
  const nearestAvailable = availablePharmacies[0];
  const lowestPrice = isAvailableAnywhere
    ? Math.min(...availablePharmacies.map((a) => a.price))
    : medicine.referencePrice;

  const handleOpenOrderModal = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (availablePharmacies.length > 0) {
      setSelectedPharmacyId(availablePharmacies[0].pharmacy.id);
    }
    setOrderModalOpen(true);
  };

  const handleConfirmAddToCart = () => {
    const target = availablePharmacies.find((a) => a.pharmacy.id === selectedPharmacyId) || availablePharmacies[0];
    if (target) {
      addToCart(medicine, target.pharmacy, orderQty);
      setOrderModalOpen(false);
    }
  };

  const handleDirectBuyNow = () => {
    const target = availablePharmacies.find((a) => a.pharmacy.id === selectedPharmacyId) || availablePharmacies[0];
    if (target) {
      addToCart(medicine, target.pharmacy, orderQty);
      setOrderModalOpen(false);
      navigate('/cart');
    }
  };

  return (
    <>
      <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition duration-200 flex flex-col justify-between overflow-hidden">
        {/* Card Header & Badges */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                {medicine.category}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700">
                {medicine.form}
              </span>
            </div>

            {/* Availability Status Badge */}
            {isAvailableAnywhere ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>In Stock ({availablePharmacies.length} nearby)</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 shrink-0">
                <XCircle className="w-3.5 h-3.5" />
                <span>Out of Stock</span>
              </span>
            )}
          </div>

          {/* Medicine Title & Generic Name */}
          <Link
            to={`/medicine/${medicine.id}`}
            className="block group-hover:text-blue-600 transition"
          >
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              {medicine.name}
            </h3>
          </Link>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Generic: <span className="text-slate-800 font-semibold">{medicine.genericName}</span>
          </p>

          <div className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {medicine.description}
          </div>

          {/* Dosage & Packaging */}
          <div className="mt-3 flex items-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100">
            <div>
              <span className="font-bold text-slate-700">Dosage:</span> {medicine.dosage}
            </div>
            <div>
              <span className="font-bold text-slate-700">Pack:</span> {medicine.packageSize}
            </div>
          </div>

          {/* Nearby Pharmacy Highlights Section */}
          <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200">
            {nearestAvailable ? (
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-800 font-medium">
                  <div className="flex items-center gap-1.5 truncate">
                    <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="truncate font-bold text-slate-900">{nearestAvailable.pharmacy.name}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded shrink-0">
                    <MapPin className="w-3 h-3" />
                    {nearestAvailable.distanceKm} km away
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {nearestAvailable.pharmacy.address}
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1">
                  <span>Stock: {nearestAvailable.stockQuantity} available</span>
                  <span className="font-bold text-blue-600 text-xs">
                    ${nearestAvailable.price.toFixed(2)} / unit
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-slate-500 py-1">
                <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Currently out of stock at all nearby pharmacies</span>
              </div>
            )}
          </div>
        </div>

        {/* Card Footer: Price and Action Buttons */}
        <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {isAvailableAnywhere ? 'Starting from' : 'Reference Price'}
            </span>
            <span className="text-lg font-extrabold text-slate-900">
              ${lowestPrice.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/medicine/${medicine.id}`}
              className="px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition shadow-xs"
            >
              View Details
            </Link>
            <button
              onClick={handleOpenOrderModal}
              disabled={!isAvailableAnywhere}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white transition shadow-sm ${
                isAvailableAnywhere
                  ? 'bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-blue-500/20'
                  : 'bg-slate-300 cursor-not-allowed opacity-70'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Order Now</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Order / Add to Cart Modal */}
      <Modal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        title={`Order ${medicine.name}`}
        subtitle="Select your preferred pharmacy to add this medicine to your cart."
        maxWidth="lg"
      >
        <div className="space-y-4">
          <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">{medicine.name}</h4>
              <p className="text-xs text-slate-600">
                Generic: {medicine.genericName} • Dosage: {medicine.dosage}
              </p>
              {medicine.prescriptionRequired && (
                <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                  <ShieldCheck className="w-3 h-3" />
                  Prescription required upon delivery/pickup
                </div>
              )}
            </div>
          </div>

          {/* Select Pharmacy List */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Choose Available Pharmacy
            </label>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {availablePharmacies.map((avail) => {
                const isSelected = selectedPharmacyId === avail.pharmacy.id;
                return (
                  <div
                    key={avail.pharmacy.id}
                    onClick={() => setSelectedPharmacyId(avail.pharmacy.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center ${
                        isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
                      }`}>
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-800">{avail.pharmacy.name}</div>
                        <div className="text-xs text-slate-500">{avail.pharmacy.address}</div>
                        <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-2">
                          <span className="flex items-center gap-0.5 text-blue-600 font-bold">
                            <MapPin className="w-3 h-3" /> {avail.distanceKm} km
                          </span>
                          <span>•</span>
                          <span>{avail.stockQuantity} in stock</span>
                          <span>•</span>
                          <span>Delivery: ${avail.pharmacy.deliveryFee.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-extrabold text-base text-slate-900">
                        ${avail.price.toFixed(2)}
                      </div>
                      <div className="text-[10px] text-slate-500">per pack</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-xs font-bold text-slate-700">Quantity to order:</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setOrderQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-100 flex items-center justify-center transition text-xs"
              >
                -
              </button>
              <span className="font-bold text-slate-900 text-sm w-6 text-center">{orderQty}</span>
              <button
                type="button"
                onClick={() => setOrderQty((q) => Math.min(10, q + 1))}
                className="w-8 h-8 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-100 flex items-center justify-center transition text-xs"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setOrderModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmAddToCart}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={handleDirectBuyNow}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-md shadow-blue-500/20 flex items-center gap-1.5"
            >
              <span>Checkout Now</span>
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
