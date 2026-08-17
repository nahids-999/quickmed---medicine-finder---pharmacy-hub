import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Pill,
  Search,
  MapPin,
  Clock,
  ShieldCheck,
  Truck,
  Bell,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  HeartPulse,
  ShoppingBag,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SearchBar } from '../components/SearchBar';
import { MedicineCard } from '../components/MedicineCard';
import { PharmacyCard } from '../components/PharmacyCard';
import { ReminderCard } from '../components/ReminderCard';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    medicines,
    pharmacies,
    reminders,
    selectedLocation,
  } = useApp();

  const featuredMedicines = medicines.slice(0, 4);
  const featuredPharmacies = pharmacies.slice(0, 3);
  const activeReminders = reminders.filter((r) => r.isActive).slice(0, 2);

  const categories = [
    { name: 'Pain & Fever', count: '4 meds', icon: '💊', color: 'from-blue-500/10 to-indigo-500/10 text-blue-700' },
    { name: 'Antibiotics', count: '3 meds', icon: '🧬', color: 'from-red-500/10 to-pink-500/10 text-red-700' },
    { name: 'Gastrointestinal', count: '3 meds', icon: '🌱', color: 'from-amber-500/10 to-orange-500/10 text-amber-700' },
    { name: 'Allergy & Respiratory', count: '3 meds', icon: '🫁', color: 'from-emerald-500/10 to-teal-500/10 text-emerald-700' },
    { name: 'Cardiovascular', count: '2 meds', icon: '❤️', color: 'from-rose-500/10 to-red-500/10 text-rose-700' },
    { name: 'Vitamins & Supplements', count: '2 meds', icon: '✨', color: 'from-yellow-500/10 to-amber-500/10 text-amber-700' },
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-100/80 via-blue-50/30 to-white pt-10 sm:pt-16 pb-14 border-b border-slate-200">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-tr from-blue-200/30 to-indigo-200/20 blur-3xl -z-10 rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Smart Medicine Availability & Nearby Pharmacy Finder</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Find Available Medicines at{' '}
              <span className="text-blue-600">
                Nearby Pharmacies
              </span>{' '}
              in Seconds.
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
              Search medications from home, check real-time stock at verified local chemists, order for home delivery or pickup, and never miss a dose with smart pill reminders.
            </p>
          </div>

          {/* Large Hero Search Bar Component */}
          <div className="max-w-3xl mx-auto mb-10">
            <SearchBar size="lg" showPopularTags={true} />
          </div>

          {/* Value Proposition Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                <Search className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-slate-900">Real-Time Stock</div>
                <div className="text-[11px] text-slate-500 font-medium">Live pharmacy inventory</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-slate-900">Nearby Locator</div>
                <div className="text-[11px] text-slate-500 font-medium">Distance & travel time</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-slate-900">Easy Ordering</div>
                <div className="text-[11px] text-slate-500 font-medium">Delivery or store pickup</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-slate-900">Pill Reminders</div>
                <div className="text-[11px] text-slate-500 font-medium">Custom daily schedules</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* How QuickMed Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            How QuickMed Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Eliminate frantic phone calls and pharmacy hopping with quick, transparent medicine discovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Step 1 */}
          <div className="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition text-center group">
            <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-lg group-hover:bg-blue-600 group-hover:text-white transition">
              1
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Search Medication</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Enter any brand name (e.g. Panadol, Advil) or generic formula. QuickMed filters availability across stores in your location.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition text-center group">
            <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-lg group-hover:bg-emerald-600 group-hover:text-white transition">
              2
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Compare & Select Pharmacy</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              View which nearby pharmacies have the exact dosage in stock, compare prices, check distance, and see open/closed hours.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition text-center group">
            <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-lg group-hover:bg-indigo-600 group-hover:text-white transition">
              3
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Order & Set Reminders</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Place a delivery or pickup order seamlessly, receive live status tracking, and set automated dosage alarms.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Browse by Health Category
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Select a category to quickly filter medicine catalog
            </p>
          </div>
          <Link
            to="/medicines"
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>All Medicines</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => navigate(`/medicines?category=${encodeURIComponent(cat.name)}`)}
              className={`p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition text-left flex flex-col justify-between h-32 group`}
            >
              <span className="text-2xl group-hover:scale-110 transition origin-left">
                {cat.icon}
              </span>
              <div>
                <div className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                  {cat.name}
                </div>
                <div className="text-[11px] text-slate-500 font-semibold mt-0.5">
                  {cat.count}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Medicines Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              Essential Medications
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Frequently Searched Medicines
            </h2>
          </div>
          <Link
            to="/medicines"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition"
          >
            <span>View Full Catalog ({medicines.length} items)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredMedicines.map((med) => (
            <MedicineCard key={med.id} medicine={med} />
          ))}
        </div>
      </section>

      {/* Nearby Pharmacies Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              Local Chemist Directory
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Pharmacies Near {selectedLocation}
            </h2>
          </div>
          <Link
            to="/pharmacies"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition"
          >
            <span>View All Pharmacies ({pharmacies.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPharmacies.map((pharm) => (
            <PharmacyCard key={pharm.id} pharmacy={pharm} />
          ))}
        </div>
      </section>

      {/* Medicine Reminder Feature Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl overflow-hidden relative border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
                <Bell className="w-3.5 h-3.5 text-blue-400" />
                <span>Medicine Reminders</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                Never Miss a Scheduled Dosage Again.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Set personalized alarms for daily prescriptions, antibiotics, or vitamins. Specify frequency, meal timings (before/after food), and track your adherence history.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/reminders"
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition"
                >
                  Manage Reminders
                </Link>
                <Link
                  to="/reminders?action=add"
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition"
                >
                  + Add New Reminder
                </Link>
              </div>
            </div>

            {/* Reminders Preview Cards */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-blue-300 uppercase tracking-wider">
                Active Schedules Today:
              </div>
              {activeReminders.length > 0 ? (
                <div className="space-y-3">
                  {activeReminders.map((reminder) => (
                    <div
                      key={reminder.id}
                      className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-400/20 text-blue-300 flex items-center justify-center font-bold">
                          <Clock className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-bold text-sm text-white">
                            {reminder.medicineName}
                          </div>
                          <div className="text-xs text-slate-300">
                            {reminder.dosage} • {reminder.foodTiming}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-extrabold text-blue-300">
                          {reminder.reminderTime}
                        </span>
                        <div className="text-[10px] text-slate-400">{reminder.frequency}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-white/5 text-center text-xs text-slate-400 border border-white/10">
                  No active reminders configured yet. Add your first medicine reminder!
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pharmacy Partner Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-100 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-blue-600 text-white shrink-0 shadow-sm">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-slate-900">
                Are you a Licensed Pharmacy or Chemist?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
                Use the QuickMed Pharmacy Partner Portal to manage your medicine inventory, update prices, adjust stock levels in real time, and fulfill incoming orders.
              </p>
            </div>
          </div>
          <Link
            to="/pharmacy-admin"
            className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-400 font-bold text-xs shrink-0 transition flex items-center gap-2 shadow-sm"
          >
            <span>Open Pharmacy Portal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
};
