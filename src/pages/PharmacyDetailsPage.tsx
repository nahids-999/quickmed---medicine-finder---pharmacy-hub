import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Building2,
  MapPin,
  Clock,
  Phone,
  Mail,
  Star,
  Truck,
  Heart,
  Search,
  Pill,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ShoppingCart,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PharmacyDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    getPharmacyById,
    getPharmacyInventory,
    isFavoritePharmacy,
    toggleFavoritePharmacy,
    addToCart,
  } = useApp();

  const pharmacy = getPharmacyById(id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  if (!pharmacy) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 mx-auto flex items-center justify-center">
          <Building2 className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Pharmacy Not Found</h2>
        <p className="text-xs text-slate-500">
          The requested pharmacy could not be found.
        </p>
        <Link
          to="/pharmacies"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-bold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Pharmacies</span>
        </Link>
      </div>
    );
  }

  const isFav = isFavoritePharmacy(pharmacy.id);
  const inventoryList = getPharmacyInventory(pharmacy.id);

  const categories = ['All', ...Array.from(new Set(inventoryList.map((inv) => inv.medicine.category)))];

  const filteredInventory = useMemo(() => {
    return inventoryList.filter(({ medicine, item }) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = medicine.name.toLowerCase().includes(q);
        const matchGen = medicine.genericName.toLowerCase().includes(q);
        if (!matchName && !matchGen) return false;
      }

      if (selectedCategory !== 'All' && medicine.category !== selectedCategory) {
        return false;
      }

      return true;
    });
  }, [inventoryList, searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back button */}
      <Link
        to="/pharmacies"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Nearby Pharmacies</span>
      </Link>

      {/* Pharmacy Profile Hero Header */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          
          {/* Info */}
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {pharmacy.isOpen ? (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Open Now</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                  <span>Closed</span>
                </span>
              )}

              {pharmacy.is24Hours && (
                <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  24/7 Round-the-Clock Service
                </span>
              )}

              <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                <MapPin className="w-3.5 h-3.5" />
                <span>{pharmacy.distanceKm} km from your location</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              {pharmacy.name}
            </h1>

            <div className="flex items-center gap-2 text-xs font-medium">
              <div className="flex items-center text-amber-500">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-slate-900 ml-1">{pharmacy.rating}</span>
              </div>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">{pharmacy.reviewCount} customer ratings</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">{pharmacy.area}, {pharmacy.city}</span>
            </div>

            {/* Address and details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{pharmacy.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Hours: {pharmacy.openingHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{pharmacy.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{pharmacy.email}</span>
              </div>
            </div>
          </div>

          {/* Delivery & Favorite Actions Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 md:min-w-[260px] space-y-3">
            <div className="text-xs">
              <div className="text-slate-400 font-bold uppercase text-[10px]">Delivery Service</div>
              {pharmacy.deliveryAvailable ? (
                <div className="font-bold text-emerald-700 text-sm mt-0.5 flex items-center gap-1.5">
                  <Truck className="w-4 h-4" />
                  <span>${pharmacy.deliveryFee.toFixed(2)} • ~{pharmacy.minDeliveryMinutes} mins</span>
                </div>
              ) : (
                <div className="font-semibold text-slate-600 text-xs mt-0.5">
                  In-store pickup only
                </div>
              )}
            </div>

            <button
              onClick={() => toggleFavoritePharmacy(pharmacy.id)}
              className={`w-full py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                isFav
                  ? 'bg-rose-50 border-rose-200 text-rose-700'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
              <span>{isFav ? 'Saved in Favorites' : 'Save as Favorite'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Available Medicines in this Pharmacy */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Pill className="w-5 h-5 text-blue-600" />
              <span>Available Medicines at this Store</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Live inventory verified directly from {pharmacy.name}.
            </p>
          </div>

          {/* Search within pharmacy */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in this pharmacy..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs shadow-blue-500/20'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Inventory List Grid */}
        {filteredInventory.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredInventory.map(({ medicine, item }) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {medicine.category}
                    </span>
                    {item.isAvailable && item.stockQuantity > 0 ? (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{item.stockQuantity} in stock</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200 flex items-center gap-1">
                        <XCircle className="w-3 h-3" />
                        <span>Out of stock</span>
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/medicine/${medicine.id}`}
                    className="font-bold text-slate-900 hover:text-blue-600 transition block text-sm"
                  >
                    {medicine.name}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">
                    Generic: {medicine.genericName} • {medicine.dosage}
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-2 leading-relaxed font-normal">
                    {medicine.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs text-slate-400 block font-bold">Price</span>
                    <span className="text-base font-black text-slate-900">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Link
                      to={`/medicine/${medicine.id}`}
                      className="px-2.5 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                    >
                      Details
                    </Link>
                    <button
                      onClick={() => addToCart(medicine, pharmacy, 1)}
                      disabled={!item.isAvailable || item.stockQuantity <= 0}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1 transition ${
                        item.isAvailable && item.stockQuantity > 0
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs shadow-blue-500/20'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
              <Pill className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">No medicines found</h3>
            <p className="text-xs text-slate-500 font-normal">
              No matching medicines found for the selected query or category in this store.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};
