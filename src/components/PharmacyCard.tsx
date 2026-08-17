import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  MapPin,
  Clock,
  Phone,
  Star,
  Truck,
  Heart,
  ChevronRight,
  Pill,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { Pharmacy } from '../types';
import { useApp } from '../context/AppContext';
import { Modal } from './Modal';

interface PharmacyCardProps {
  pharmacy: Pharmacy;
}

export const PharmacyCard: React.FC<PharmacyCardProps> = ({ pharmacy }) => {
  const { isFavoritePharmacy, toggleFavoritePharmacy, getPharmacyInventory } = useApp();
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const inventoryEntries = getPharmacyInventory(pharmacy.id);
  const inStockMedicines = inventoryEntries.filter((inv) => inv.item.isAvailable && inv.item.stockQuantity > 0);
  const isFav = isFavoritePharmacy(pharmacy.id);

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition duration-200 flex flex-col justify-between overflow-hidden group">
        <div className="p-5">
          {/* Header row: Open Status + Distance + Favorite */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              {pharmacy.isOpen ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Open Now</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                  <span className="w-2 h-2 rounded-full bg-slate-400" />
                  <span>Closed</span>
                </span>
              )}

              {pharmacy.is24Hours && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  24/7 Service
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                <MapPin className="w-3 h-3 text-blue-600" />
                {pharmacy.distanceKm} km away
              </span>
              <button
                onClick={() => toggleFavoritePharmacy(pharmacy.id)}
                className={`p-1.5 rounded-xl border transition ${
                  isFav
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'
                }`}
                title={isFav ? 'Remove from favorites' : 'Save as favorite pharmacy'}
                aria-label="Toggle Favorite"
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
              </button>
            </div>
          </div>

          {/* Pharmacy Name & Rating */}
          <Link to={`/pharmacy/${pharmacy.id}`} className="block group-hover:text-blue-600 transition">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              {pharmacy.name}
            </h3>
          </Link>

          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center text-amber-500">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-slate-800 ml-1">{pharmacy.rating}</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500">{pharmacy.reviewCount} customer reviews</span>
          </div>

          {/* Address & Hours */}
          <div className="mt-3 space-y-1.5 text-xs text-slate-600">
            <div className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span className="leading-tight">{pharmacy.address}, {pharmacy.city}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{pharmacy.openingHours}</span>
            </div>
          </div>

          {/* Available Medicines Summary */}
          <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <Pill className="w-3.5 h-3.5 text-blue-600" />
                Available Inventory:
              </span>
              <span className="font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full text-[11px]">
                {inStockMedicines.length} in stock
              </span>
            </div>
            <div className="flex flex-wrap gap-1 mt-1">
              {inStockMedicines.slice(0, 3).map((entry) => (
                <span
                  key={entry.item.id}
                  className="text-[11px] px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium truncate max-w-[130px]"
                >
                  {entry.medicine.name}
                </span>
              ))}
              {inStockMedicines.length > 3 && (
                <span className="text-[10px] font-bold text-slate-500 px-1.5 py-0.5">
                  +{inStockMedicines.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            {pharmacy.deliveryAvailable ? (
              <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                <Truck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Delivery: ${pharmacy.deliveryFee.toFixed(2)} ({pharmacy.minDeliveryMinutes}m)</span>
              </span>
            ) : (
              <span className="text-slate-500 font-medium text-[11px]">In-store Pickup Only</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setContactModalOpen(true)}
              className="p-2 rounded-xl text-slate-600 bg-white hover:bg-slate-100 border border-slate-300 transition"
              title="Call Pharmacy"
              aria-label="Call Pharmacy"
            >
              <Phone className="w-3.5 h-3.5" />
            </button>
            <Link
              to={`/pharmacy/${pharmacy.id}`}
              className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition shadow-sm shadow-blue-500/20"
            >
              <span>View Pharmacy</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Pharmacy Contact & Directions Modal */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title={pharmacy.name}
        subtitle="Pharmacy contact information & simulated store directions"
        maxWidth="md"
      >
        <div className="space-y-4 text-xs sm:text-sm">
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">Phone Number:</span>
              <a
                href={`tel:${pharmacy.phone}`}
                className="font-bold text-blue-600 hover:underline"
              >
                {pharmacy.phone}
              </a>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">Email:</span>
              <span className="text-slate-700">{pharmacy.email}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">Operating Hours:</span>
              <span className="text-slate-700">{pharmacy.openingHours}</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-600" />
              Address & Mock Directions
            </h4>
            <p className="text-slate-600 mb-2">
              {pharmacy.address}, {pharmacy.area}, {pharmacy.city}
            </p>
            <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-xs text-slate-500">
              📍 Simulated GPS Coordinates: {pharmacy.latitude}° N, {pharmacy.longitude}° W • Est. travel time: {Math.round(pharmacy.distanceKm * 4)} minutes
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setContactModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-900 transition"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
