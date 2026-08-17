import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Pill, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { AVAILABLE_LOCATIONS } from '../data/mockData';

interface SearchBarProps {
  initialQuery?: string;
  onSearch?: (query: string, location: string) => void;
  showPopularTags?: boolean;
  size?: 'lg' | 'md';
  autoFocus?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialQuery = '',
  onSearch,
  showPopularTags = true,
  size = 'lg',
  autoFocus = false,
}) => {
  const navigate = useNavigate();
  const {
    medicines,
    selectedLocation,
    setSelectedLocation,
    addRecentSearch,
    recentSearches,
  } = useApp();

  const [query, setQuery] = useState(initialQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute autocomplete suggestions based on query
  const suggestions = query.trim()
    ? medicines.filter(
        (m) =>
          m.name.toLowerCase().includes(query.toLowerCase()) ||
          m.genericName.toLowerCase().includes(query.toLowerCase()) ||
          m.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleExecuteSearch = (searchQuery: string) => {
    const clean = searchQuery.trim();
    if (clean) {
      addRecentSearch(clean);
    }
    setShowSuggestions(false);

    if (onSearch) {
      onSearch(clean, selectedLocation);
    } else {
      navigate(`/medicines?q=${encodeURIComponent(clean)}&loc=${encodeURIComponent(selectedLocation)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleExecuteSearch(query);
    }
  };

  const popularMeds = ['Paracetamol', 'Amoxicillin', 'Omeprazole', 'Cetirizine', 'Ibuprofen', 'Metformin'];

  const isLarge = size === 'lg';

  return (
    <div className="w-full max-w-4xl mx-auto" ref={containerRef}>
      {/* Main Search Bar Wrapper */}
      <div
        className={`relative flex flex-col sm:flex-row items-stretch bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200 hover:border-slate-300 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-500/15 transition duration-200 ${
          isLarge ? 'p-2' : 'p-1.5'
        }`}
      >
        {/* Medicine Input field */}
        <div className="flex-1 flex items-center px-3 gap-2.5 min-w-0">
          <Search className="w-5 h-5 text-blue-600 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={handleKeyDown}
            autoFocus={autoFocus}
            placeholder="Search for a medicine by brand or generic name..."
            className="w-full bg-transparent text-slate-800 text-sm sm:text-base placeholder-slate-400 font-medium focus:outline-none"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                if (onSearch) onSearch('', selectedLocation);
              }}
              className="text-slate-400 hover:text-slate-600 p-1 transition"
              aria-label="Clear search input"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Divider in Desktop */}
        <div className="hidden sm:block w-px bg-slate-200 my-1" />

        {/* Location Dropdown inside search bar */}
        <div className="flex items-center px-3 py-2 sm:py-0 gap-2 border-t sm:border-t-0 border-slate-100 bg-slate-50 sm:bg-transparent rounded-xl sm:rounded-none">
          <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="bg-transparent text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none cursor-pointer max-w-[170px] truncate"
            title="Location"
          >
            {AVAILABLE_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Submit / Find Medicine button */}
        <button
          onClick={() => handleExecuteSearch(query)}
          className={`flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition active:scale-[0.98] ${
            isLarge ? 'px-6 py-3.5 mt-2 sm:mt-0' : 'px-5 py-2.5 mt-1 sm:mt-0'
          }`}
        >
          <span>Find Medicine</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Autocomplete Suggestions Dropdown */}
      {showSuggestions && (suggestions.length > 0 || recentSearches.length > 0) && (
        <div className="absolute left-0 right-0 max-w-4xl mx-auto mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-30 animate-in fade-in zoom-in-95 duration-100">
          {/* Matches List */}
          {suggestions.length > 0 && (
            <div className="p-2">
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Matching Medicines
              </div>
              {suggestions.map((med) => (
                <button
                  key={med.id}
                  onClick={() => {
                    setQuery(med.name);
                    handleExecuteSearch(med.name);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-blue-50 flex items-center justify-between transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-blue-600 flex items-center justify-center font-bold">
                      <Pill className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800 group-hover:text-blue-600">
                        {med.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        Generic: {med.genericName} • {med.dosage}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                    From ${med.referencePrice.toFixed(2)}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Recent searches */}
          {recentSearches.length > 0 && (
            <div className="p-2 border-t border-slate-100 bg-slate-50/50">
              <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Recent Searches
              </div>
              <div className="flex flex-wrap gap-1.5 px-3 py-1.5">
                {recentSearches.slice(0, 5).map((rs) => (
                  <button
                    key={rs.id}
                    onClick={() => {
                      setQuery(rs.query);
                      handleExecuteSearch(rs.query);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-300 transition"
                  >
                    <span>{rs.query}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Popular Quick Filter Tags */}
      {showPopularTags && (
        <div className="flex items-center flex-wrap gap-2 mt-3 justify-center sm:justify-start">
          <span className="text-xs font-semibold text-slate-500">Popular searches:</span>
          {popularMeds.map((medName) => (
            <button
              key={medName}
              onClick={() => {
                setQuery(medName);
                handleExecuteSearch(medName);
              }}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 transition border border-slate-200 shadow-xs"
            >
              {medName}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
