import React, { useState, useMemo } from 'react';
import {
  Building2,
  Search,
  MapPin,
  Clock,
  Truck,
  Star,
  CheckCircle2,
  Filter,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PharmacyCard } from '../components/PharmacyCard';
import { AVAILABLE_LOCATIONS } from '../data/mockData';

export const NearbyPharmaciesPage: React.FC = () => {
  const {
    pharmacies,
    selectedLocation,
    setSelectedLocation,
    favoritePharmacyIds,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [openOnly, setOpenOnly] = useState(false);
  const [deliveryOnly, setDeliveryOnly] = useState(false);
  const [is24HoursOnly, setIs24HoursOnly] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'distance' | 'rating' | 'name'>('distance');

  const filteredPharmacies = useMemo(() => {
    return pharmacies
      .filter((pharm) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = pharm.name.toLowerCase().includes(q);
          const matchAddress = pharm.address.toLowerCase().includes(q);
          const matchArea = pharm.area.toLowerCase().includes(q);
          if (!matchName && !matchAddress && !matchArea) return false;
        }

        if (openOnly && !pharm.isOpen) return false;
        if (deliveryOnly && !pharm.deliveryAvailable) return false;
        if (is24HoursOnly && !pharm.is24Hours) return false;
        if (favoritesOnly && !favoritePharmacyIds.includes(pharm.id)) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'distance') return a.distanceKm - b.distanceKm;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [pharmacies, searchQuery, openOnly, deliveryOnly, is24HoursOnly, favoritesOnly, sortBy, favoritePharmacyIds]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-4 border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
              <Building2 className="w-3.5 h-3.5" />
              <span>Verified Local Chemists & Drugstores</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Nearby Pharmacies
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              Locate licensed pharmacies near you, view live operating hours, delivery fees, and in-stock inventory.
            </p>
          </div>

          {/* Location Picker Box */}
          <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 min-w-[240px]">
            <label className="block text-[11px] font-bold text-blue-300 uppercase tracking-wider mb-1">
              Your Current Location
            </label>
            <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-white/10">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer w-full"
              >
                {AVAILABLE_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="bg-slate-800 text-white font-medium">
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          
          {/* Pharmacy search input */}
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pharmacy by name or street address..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Sort selection */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 font-bold whitespace-nowrap">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none"
            >
              <option value="distance">Distance (Nearest First)</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Quick Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-400 font-bold mr-1">Filter:</span>

          <button
            onClick={() => setOpenOnly(!openOnly)}
            className={`px-3 py-1.5 rounded-full font-bold transition border ${
              openOnly
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            ● Open Now Only
          </button>

          <button
            onClick={() => setDeliveryOnly(!deliveryOnly)}
            className={`px-3 py-1.5 rounded-full font-bold transition border ${
              deliveryOnly
                ? 'bg-blue-50 text-blue-800 border-blue-300'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            🚚 Home Delivery Available
          </button>

          <button
            onClick={() => setIs24HoursOnly(!is24HoursOnly)}
            className={`px-3 py-1.5 rounded-full font-bold transition border ${
              is24HoursOnly
                ? 'bg-indigo-50 text-indigo-800 border-indigo-300'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            🕒 24/7 Service
          </button>

          <button
            onClick={() => setFavoritesOnly(!favoritesOnly)}
            className={`px-3 py-1.5 rounded-full font-bold transition border ${
              favoritesOnly
                ? 'bg-rose-50 text-rose-800 border-rose-300'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            ❤️ Saved Favorites
          </button>

          {(openOnly || deliveryOnly || is24HoursOnly || favoritesOnly || searchQuery) && (
            <button
              onClick={() => {
                setOpenOnly(false);
                setDeliveryOnly(false);
                setIs24HoursOnly(false);
                setFavoritesOnly(false);
                setSearchQuery('');
              }}
              className="text-xs text-rose-600 hover:underline font-bold ml-auto"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Pharmacies Grid */}
      {filteredPharmacies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPharmacies.map((pharm) => (
            <PharmacyCard key={pharm.id} pharmacy={pharm} />
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
            <Building2 className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-lg font-bold text-slate-900">
              No pharmacies match your filters
            </h3>
            <p className="text-xs text-slate-500 font-normal">
              Try adjusting your search criteria or resetting filters.
            </p>
          </div>
          <button
            onClick={() => {
              setOpenOnly(false);
              setDeliveryOnly(false);
              setIs24HoursOnly(false);
              setFavoritesOnly(false);
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-sm shadow-blue-500/20"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
};
