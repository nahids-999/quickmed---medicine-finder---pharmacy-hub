import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  Pill,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Sparkles,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MedicineCategory, MedicineForm } from '../types';
import { MedicineCard } from '../components/MedicineCard';
import { SearchBar } from '../components/SearchBar';

export const FindMedicinePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { medicines, getMedicineAvailability, selectedLocation } = useApp();

  const urlQuery = searchParams.get('q') || '';
  const urlCategory = searchParams.get('category') || 'All';

  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory);
  const [selectedForm, setSelectedForm] = useState<string>('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [otcOnly, setOtcOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'name'>('recommended');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  const categories: (MedicineCategory | 'All')[] = [
    'All',
    'Pain & Fever',
    'Antibiotics',
    'Gastrointestinal',
    'Allergy & Respiratory',
    'Cardiovascular',
    'Diabetes',
    'Vitamins & Supplements',
    'First Aid & Topicals',
  ];

  const forms: (MedicineForm | 'All')[] = [
    'All',
    'Tablet',
    'Capsule',
    'Syrup',
    'Drops',
    'Inhaler',
    'Ointment',
    'Powder',
  ];

  // Filter & Sort Logic
  const filteredMedicines = useMemo(() => {
    return medicines
      .filter((med) => {
        // Query check
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = med.name.toLowerCase().includes(q);
          const matchGeneric = med.genericName.toLowerCase().includes(q);
          const matchBrand = med.brand.toLowerCase().includes(q);
          const matchDesc = med.description.toLowerCase().includes(q);
          if (!matchName && !matchGeneric && !matchBrand && !matchDesc) return false;
        }

        // Category check
        if (selectedCategory !== 'All' && med.category !== selectedCategory) {
          return false;
        }

        // Form check
        if (selectedForm !== 'All' && med.form !== selectedForm) {
          return false;
        }

        // In Stock Only check
        if (inStockOnly) {
          const avail = getMedicineAvailability(med.id);
          const hasStock = avail.some((a) => a.isAvailable && a.stockQuantity > 0);
          if (!hasStock) return false;
        }

        // OTC Only check
        if (otcOnly && med.prescriptionRequired) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.referencePrice - b.referencePrice;
        if (sortBy === 'price-desc') return b.referencePrice - a.referencePrice;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0; // recommended
      });
  }, [medicines, searchQuery, selectedCategory, selectedForm, inStockOnly, otcOnly, sortBy, getMedicineAvailability]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedForm('All');
    setInStockOnly(false);
    setOtcOnly(false);
    setSortBy('recommended');
    setSearchParams({});
  };

  const handleSearchExecute = (q: string) => {
    setSearchQuery(q);
    const params = new URLSearchParams(searchParams);
    if (q) {
      params.set('q', q);
    } else {
      params.delete('q');
    }
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header & Search Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-4 border border-slate-800">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30 mb-2">
            <Search className="w-3.5 h-3.5" />
            <span>Search & Availability Matrix</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Find Medicines Across Nearby Pharmacies
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 font-normal">
            Compare live stock availability, dosage variations, and prices across verified chemists near{' '}
            <strong className="text-blue-300">{selectedLocation}</strong>.
          </p>
        </div>

        {/* Embedded Search Bar */}
        <div className="pt-2">
          <SearchBar
            initialQuery={searchQuery}
            onSearch={(q) => handleSearchExecute(q)}
            showPopularTags={false}
            size="md"
          />
        </div>
      </div>

      {/* Main Content Layout: Filters Sidebar + Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-6 sticky top-20">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Filter className="w-4 h-4 text-blue-600" />
              <span>Filter Catalog</span>
            </h3>
            <button
              onClick={handleClearFilters}
              className="text-xs text-slate-500 hover:text-blue-600 font-bold flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Health Category
            </label>
            <div className="space-y-1 max-h-52 overflow-y-auto pr-1 text-xs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    const params = new URLSearchParams(searchParams);
                    if (cat !== 'All') params.set('category', cat);
                    else params.delete('category');
                    setSearchParams(params);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-xl font-medium transition flex items-center justify-between ${
                    selectedCategory === cat
                      ? 'bg-blue-50 text-blue-800 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && (
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Medicine Form Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Dosage Form
            </label>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {forms.map((f) => (
                <button
                  key={f}
                  onClick={() => setSelectedForm(f)}
                  className={`px-2.5 py-1.5 rounded-xl border text-center font-medium transition ${
                    selectedForm === f
                      ? 'border-blue-600 bg-blue-50 text-blue-800 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-bold text-slate-700">
                In Stock Nearby Only
              </span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 accent-blue-600 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-bold text-slate-700">
                Over-the-Counter (No Rx)
              </span>
              <input
                type="checkbox"
                checked={otcOnly}
                onChange={(e) => setOtcOnly(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 accent-blue-600 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Top Bar: Results Count, Sort, Mobile Filter Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" />
                <span>Filters</span>
              </button>

              <span className="text-xs font-medium text-slate-600">
                Found <strong className="text-slate-900 font-bold">{filteredMedicines.length}</strong>{' '}
                medicines
                {searchQuery && (
                  <span>
                    {' '}
                    for "<strong>{searchQuery}</strong>"
                  </span>
                )}
              </span>
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 font-bold hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Active Filter Tags */}
          {(selectedCategory !== 'All' || selectedForm !== 'All' || inStockOnly || otcOnly || searchQuery) && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-bold">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                  Search: {searchQuery}
                  <button onClick={() => handleSearchExecute('')}>
                    <X className="w-3 h-3 text-blue-600 hover:text-blue-900" />
                  </button>
                </span>
              )}
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                  Category: {selectedCategory}
                  <button onClick={() => setSelectedCategory('All')}>
                    <X className="w-3 h-3 text-blue-600 hover:text-blue-900" />
                  </button>
                </span>
              )}
              {selectedForm !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                  Form: {selectedForm}
                  <button onClick={() => setSelectedForm('All')}>
                    <X className="w-3 h-3 text-blue-600 hover:text-blue-900" />
                  </button>
                </span>
              )}
              {inStockOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  In Stock Only
                  <button onClick={() => setInStockOnly(false)}>
                    <X className="w-3 h-3 text-emerald-600 hover:text-emerald-900" />
                  </button>
                </span>
              )}
              {otcOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                  No Prescription
                  <button onClick={() => setOtcOnly(false)}>
                    <X className="w-3 h-3 text-blue-600 hover:text-blue-900" />
                  </button>
                </span>
              )}
              <button
                onClick={handleClearFilters}
                className="text-xs text-rose-600 hover:underline font-bold ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <div className="lg:hidden bg-white p-5 rounded-2xl border border-slate-200 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="font-bold text-sm text-slate-800">Filter Options</span>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="text-xs text-slate-500 font-bold"
                >
                  Close
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl border border-slate-300"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Form</label>
                <select
                  value={selectedForm}
                  onChange={(e) => setSelectedForm(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl border border-slate-300"
                >
                  {forms.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">In Stock Nearby</span>
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={handleClearFilters}
                  className="px-3 py-1.5 text-xs text-slate-600 font-bold"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="px-4 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-bold"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          {/* Medicines Grid */}
          {filteredMedicines.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMedicines.map((med) => (
                <MedicineCard key={med.id} medicine={med} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center space-y-4 shadow-xs">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
                <Pill className="w-8 h-8 rotate-45" />
              </div>
              <div className="max-w-md mx-auto space-y-1.5">
                <h3 className="text-lg font-bold text-slate-900">
                  No matching medicines found
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-normal">
                  We couldn't find any medications matching your active search or filter criteria.
                  Try searching by generic name (e.g. "Paracetamol", "Amoxicillin") or clearing filters.
                </p>
              </div>
              <button
                onClick={handleClearFilters}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm shadow-blue-500/20"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
