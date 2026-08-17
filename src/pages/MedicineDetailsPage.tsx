import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Pill,
  MapPin,
  Building2,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Clock,
  AlertTriangle,
  ShoppingCart,
  ArrowLeft,
  Info,
  Calendar,
  Share2,
  Plus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/Modal';

export const MedicineDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    getMedicineById,
    getMedicineAvailability,
    addToCart,
    addReminder,
    showToast,
  } = useApp();

  const medicine = getMedicineById(id || '');
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [reminderModalOpen, setReminderModalOpen] = useState(false);

  // Quick reminder form state
  const [reminderTime, setReminderTime] = useState('08:00');
  const [reminderFrequency, setReminderFrequency] = useState('Once daily');
  const [reminderFood, setReminderFood] = useState('After food');

  if (!medicine) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 mx-auto flex items-center justify-center">
          <Pill className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Medicine Not Found</h2>
        <p className="text-xs text-slate-500">
          The requested medication does not exist in our catalog.
        </p>
        <Link
          to="/medicines"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-bold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Medicine Search</span>
        </Link>
      </div>
    );
  }

  const availabilityList = getMedicineAvailability(medicine.id);
  const inStockPharmacies = availabilityList.filter((a) => a.isAvailable && a.stockQuantity > 0);
  const isAvailableAnywhere = inStockPharmacies.length > 0;

  // Selected or default pharmacy
  const activePharmacyEntry =
    inStockPharmacies.find((a) => a.pharmacy.id === selectedPharmacyId) ||
    inStockPharmacies[0] ||
    availabilityList[0];

  const handleAddToCart = (pharmacyEntry = activePharmacyEntry) => {
    if (!pharmacyEntry || !pharmacyEntry.isAvailable) {
      showToast('Unavailable', 'This medicine is out of stock at this pharmacy.', 'error');
      return;
    }
    addToCart(medicine, pharmacyEntry.pharmacy, quantity);
  };

  const handleBuyNow = (pharmacyEntry = activePharmacyEntry) => {
    if (!pharmacyEntry || !pharmacyEntry.isAvailable) {
      showToast('Unavailable', 'This medicine is out of stock at this pharmacy.', 'error');
      return;
    }
    addToCart(medicine, pharmacyEntry.pharmacy, quantity);
    navigate('/cart');
  };

  const handleCreateReminder = (e: React.FormEvent) => {
    e.preventDefault();
    addReminder({
      medicineName: medicine.name,
      dosage: medicine.dosage,
      reminderTime,
      frequency: reminderFrequency as any,
      foodTiming: reminderFood as any,
      notes: `Take ${medicine.dosage} as prescribed`,
      isActive: true,
      startDate: new Date().toISOString().split('T')[0],
    });
    setReminderModalOpen(false);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied', 'Medicine details link copied to clipboard.', 'info');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back link & breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          to="/medicines"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Medicines</span>
        </Link>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition shadow-xs"
        >
          <Share2 className="w-3.5 h-3.5 text-slate-500" />
          <span>Share Medicine</span>
        </button>
      </div>

      {/* Main Medicine Overview Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Info & Badges */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                {medicine.category}
              </span>
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                {medicine.form}
              </span>
              {medicine.prescriptionRequired ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                  <span>Prescription Required (Rx)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                  <span>Over-the-Counter (OTC)</span>
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {medicine.name}
            </h1>
            <p className="text-sm font-semibold text-slate-600">
              Active / Generic Ingredient:{' '}
              <span className="text-blue-600 font-bold">{medicine.genericName}</span>
            </p>
            <p className="text-xs text-slate-400 font-medium">
              Brand: {medicine.brand} • Manufacturer: {medicine.manufacturer}
            </p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              About This Medication
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              {medicine.description}
            </p>
          </div>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">Dosage Strength</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{medicine.dosage}</div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">Packaging</div>
              <div className="text-sm font-bold text-slate-800 mt-0.5">{medicine.packageSize}</div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase">Availability</div>
              <div className="text-sm font-bold text-emerald-700 mt-0.5">
                {inStockPharmacies.length} nearby stores
              </div>
            </div>
          </div>

          {/* Usage Instructions & Side Effects */}
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-blue-600" />
                Standard Usage Information
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                {medicine.usageInfo}
              </p>
            </div>

            {medicine.sideEffects && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Possible Side Effects & Precautions
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {medicine.sideEffects}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Order Box & Live Pharmacy Picker */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Order Online
              </span>
              {isAvailableAnywhere ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>In Stock</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-100/80 px-2.5 py-0.5 rounded-full">
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Out of Stock</span>
                </span>
              )}
            </div>

            {/* Price display */}
            <div>
              <div className="text-xs text-slate-500 font-semibold">Selected Pharmacy Price:</div>
              <div className="text-3xl font-black text-slate-900 mt-0.5">
                ${(activePharmacyEntry ? activePharmacyEntry.price : medicine.referencePrice).toFixed(2)}
                <span className="text-xs text-slate-500 font-normal ml-1.5">/ pack</span>
              </div>
            </div>

            {/* Pharmacy Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Choose Fulfilling Pharmacy:
              </label>
              {inStockPharmacies.length > 0 ? (
                <div className="space-y-2">
                  {inStockPharmacies.map((avail) => {
                    const isSelected =
                      (selectedPharmacyId || inStockPharmacies[0].pharmacy.id) ===
                      avail.pharmacy.id;
                    return (
                      <div
                        key={avail.pharmacy.id}
                        onClick={() => setSelectedPharmacyId(avail.pharmacy.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between text-xs ${
                          isSelected
                            ? 'border-blue-600 bg-white ring-2 ring-blue-500/20 shadow-xs'
                            : 'border-slate-200 bg-white/70 hover:bg-white'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-slate-800">{avail.pharmacy.name}</div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 font-medium">
                            <MapPin className="w-3 h-3 text-blue-600" />
                            <span>{avail.distanceKm} km away • {avail.stockQuantity} in stock</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-black text-sm text-slate-900">
                            ${avail.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-500 font-medium">
                  Currently not in stock at any nearby partner pharmacies.
                </div>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200">
              <span className="text-xs font-bold text-slate-700">Quantity</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-lg bg-slate-100 font-bold hover:bg-slate-200 transition text-xs"
                >
                  -
                </button>
                <span className="w-6 text-center font-bold text-xs">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-7 h-7 rounded-lg bg-slate-100 font-bold hover:bg-slate-200 transition text-xs"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <button
              onClick={() => handleBuyNow()}
              disabled={!isAvailableAnywhere}
              className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition ${
                isAvailableAnywhere
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20 active:scale-[0.98]'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Order Now / Instant Checkout</span>
            </button>

            <button
              onClick={() => handleAddToCart()}
              disabled={!isAvailableAnywhere}
              className="w-full py-2.5 rounded-xl font-bold text-xs bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 transition flex items-center justify-center gap-1.5"
            >
              <span>Add to Cart</span>
            </button>

            <button
              onClick={() => setReminderModalOpen(true)}
              className="w-full py-2 rounded-xl font-bold text-xs text-blue-600 hover:bg-blue-50 transition flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Set Medicine Reminder</span>
            </button>
          </div>
        </div>

      </div>

      {/* Nearby Pharmacy Availability Full Comparison Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
        <div>
          <h3 className="text-lg font-black text-slate-900">
            Live Pharmacy Availability & Distance Matrix
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Real-time stock status of <strong>{medicine.name}</strong> across all partner pharmacies.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase font-bold text-[11px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Pharmacy</th>
                <th className="py-3 px-4">Location / Distance</th>
                <th className="py-3 px-4">Operating Hours</th>
                <th className="py-3 px-4">Stock Status</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {availabilityList.map((entry) => (
                <tr key={entry.pharmacy.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-3.5 px-4">
                    <Link
                      to={`/pharmacy/${entry.pharmacy.id}`}
                      className="font-bold text-slate-900 hover:text-blue-600 transition block"
                    >
                      {entry.pharmacy.name}
                    </Link>
                    <span className="text-[11px] text-slate-500 font-medium">{entry.pharmacy.address}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                      <MapPin className="w-3 h-3 text-blue-600" />
                      {entry.distanceKm} km away
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 font-medium">
                    {entry.pharmacy.openingHours}
                  </td>
                  <td className="py-3.5 px-4">
                    {entry.isAvailable && entry.stockQuantity > 0 ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{entry.stockQuantity} units left</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-700 font-bold bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Out of Stock</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-black text-sm text-slate-900">
                    ${entry.price.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleAddToCart(entry)}
                      disabled={!entry.isAvailable || entry.stockQuantity <= 0}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs transition ${
                        entry.isAvailable && entry.stockQuantity > 0
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs shadow-blue-500/20'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Add to Cart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Healthcare Disclaimer */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <strong className="block font-bold">Important Medical Information:</strong>
          QuickMed provides medicine availability and pharmacy services. Always consult a qualified healthcare professional before using medication. Do not exceed the recommended dose.
        </div>
      </div>

      {/* Set Reminder Modal */}
      <Modal
        isOpen={reminderModalOpen}
        onClose={() => setReminderModalOpen(false)}
        title={`Set Reminder for ${medicine.name}`}
        subtitle="Configure daily notification schedule"
        maxWidth="md"
      >
        <form onSubmit={handleCreateReminder} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Dosage to Take
            </label>
            <input
              type="text"
              defaultValue={medicine.dosage}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-slate-800"
              readOnly
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Reminder Time
              </label>
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                required
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Frequency
              </label>
              <select
                value={reminderFrequency}
                onChange={(e) => setReminderFrequency(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-slate-800"
              >
                <option value="Once daily">Once daily</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Three times daily">Three times daily</option>
                <option value="Every 8 hours">Every 8 hours</option>
                <option value="As needed">As needed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Food Timing
            </label>
            <select
              value={reminderFood}
              onChange={(e) => setReminderFood(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-slate-800"
            >
              <option value="After food">After food</option>
              <option value="Before food">Before food</option>
              <option value="With food">With food</option>
              <option value="Anytime / Empty stomach">Anytime / Empty stomach</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <button
              type="button"
              onClick={() => setReminderModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
            >
              Save Reminder
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
