import React, { useState, useMemo } from 'react';
import {
  Store,
  Package,
  Plus,
  Edit,
  Save,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Search,
  SlidersHorizontal,
  Clock,
  Truck,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Boxes,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MedicineCategory, MedicineForm, OrderStatus } from '../types';
import { Modal } from '../components/Modal';

export const PharmacyAdminPage: React.FC = () => {
  const {
    pharmacies,
    activePharmacyId,
    setActivePharmacyId,
    getPharmacyById,
    getPharmacyInventory,
    updateInventoryItem,
    addMedicine,
    togglePharmacyOpenStatus,
    orders,
    updateOrderStatus,
    showToast,
  } = useApp();

  const currentPharmacy = getPharmacyById(activePharmacyId) || pharmacies[0];
  const inventoryList = getPharmacyInventory(currentPharmacy.id);

  const [activeTab, setActiveTab] = useState<'inventory' | 'orders'>('inventory');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);
  const [editAvailable, setEditAvailable] = useState<boolean>(true);

  // Add Medicine Modal State
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newMedName, setNewMedName] = useState('');
  const [newGenericName, setNewGenericName] = useState('');
  const [newBrand, setNewBrand] = useState('');
  const [newCategory, setNewCategory] = useState<MedicineCategory>('Pain & Fever');
  const [newForm, setNewForm] = useState<MedicineForm>('Tablet');
  const [newDosage, setNewDosage] = useState('500 mg');
  const [newPackageSize, setNewPackageSize] = useState('Box of 20 Tablets');
  const [newPrice, setNewPrice] = useState(4.50);
  const [newStock, setNewStock] = useState(50);
  const [newDescription, setNewDescription] = useState('');
  const [newUsageInfo, setNewUsageInfo] = useState('');
  const [newPrescriptionRequired, setNewPrescriptionRequired] = useState(false);

  // Filter inventory
  const filteredInventory = useMemo(() => {
    return inventoryList.filter(({ medicine, item }) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = medicine.name.toLowerCase().includes(q);
        const matchGen = medicine.genericName.toLowerCase().includes(q);
        if (!matchName && !matchGen) return false;
      }
      return true;
    });
  }, [inventoryList, searchQuery]);

  // Orders for this specific pharmacy
  const pharmacyOrders = orders.filter((o) => o.pharmacyId === currentPharmacy.id);
  const pendingOrders = pharmacyOrders.filter((o) => o.status === 'Confirmed' || o.status === 'Pending' || o.status === 'Preparing');

  const handleStartEdit = (item: any) => {
    setEditingItemId(item.id);
    setEditPrice(item.price);
    setEditStock(item.stockQuantity);
    setEditAvailable(item.isAvailable);
  };

  const handleSaveEdit = (medicineId: string) => {
    updateInventoryItem(currentPharmacy.id, medicineId, {
      price: editPrice,
      stockQuantity: editStock,
      isAvailable: editAvailable && editStock > 0,
    });
    setEditingItemId(null);
  };

  const handleAddMedicineSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newMedName.trim() || !newGenericName.trim()) {
      showToast('Fields Required', 'Please provide medicine and generic name.', 'error');
      return;
    }

    addMedicine(
      {
        name: newMedName.trim(),
        genericName: newGenericName.trim(),
        brand: newBrand.trim() || newMedName.trim(),
        category: newCategory,
        form: newForm,
        dosage: newDosage.trim(),
        packageSize: newPackageSize.trim(),
        referencePrice: newPrice,
        description: newDescription.trim() || `Clinically approved ${newGenericName} for therapeutic care.`,
        usageInfo: newUsageInfo.trim() || `Take as directed by doctor. Store in cool, dry place.`,
        prescriptionRequired: newPrescriptionRequired,
        manufacturer: 'QuickMed Verified Partner',
      },
      [
        {
          pharmacyId: currentPharmacy.id,
          stockQuantity: newStock,
          price: newPrice,
        },
      ]
    );

    setAddModalOpen(false);
    // Reset form
    setNewMedName('');
    setNewGenericName('');
    setNewBrand('');
    setNewDescription('');
    setNewUsageInfo('');
  };

  const orderStatuses: OrderStatus[] = [
    'Pending',
    'Confirmed',
    'Preparing',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header with Pharmacy Switcher */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
              <Store className="w-3.5 h-3.5" />
              <span>Pharmacy Partner Management Portal</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {currentPharmacy.name}
            </h1>
            <p className="text-xs text-slate-400">
              {currentPharmacy.address} • Phone: {currentPharmacy.phone}
            </p>
          </div>

          {/* Pharmacy Switcher Dropdown */}
          <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 min-w-[280px] space-y-2">
            <label className="block text-[11px] font-bold text-teal-300 uppercase tracking-wider">
              Switch Partner Pharmacy
            </label>
            <select
              value={activePharmacyId}
              onChange={(e) => setActivePharmacyId(e.target.value)}
              className="w-full bg-slate-900/90 text-white font-bold text-xs p-2.5 rounded-xl border border-white/20 focus:outline-none"
            >
              {pharmacies.map((pharm) => (
                <option key={pharm.id} value={pharm.id}>
                  {pharm.name} ({pharm.area})
                </option>
              ))}
            </select>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-300">Store Status:</span>
              <button
                onClick={() => togglePharmacyOpenStatus(currentPharmacy.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  currentPharmacy.isOpen
                    ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                    : 'bg-rose-500 text-white hover:bg-rose-600'
                }`}
              >
                {currentPharmacy.isOpen ? '● Open (Receiving Orders)' : '○ Closed'}
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-teal-300 font-bold uppercase">Total Stock Items</div>
            <div className="text-2xl font-black text-white mt-0.5">{inventoryList.length}</div>
            <div className="text-[11px] text-slate-400">Active in catalog</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-emerald-300 font-bold uppercase">In Stock</div>
            <div className="text-2xl font-black text-emerald-400 mt-0.5">
              {inventoryList.filter((i) => i.item.isAvailable && i.item.stockQuantity > 0).length}
            </div>
            <div className="text-[11px] text-slate-400">Available to customers</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-rose-300 font-bold uppercase">Out of Stock</div>
            <div className="text-2xl font-black text-rose-400 mt-0.5">
              {inventoryList.filter((i) => !i.item.isAvailable || i.item.stockQuantity === 0).length}
            </div>
            <div className="text-[11px] text-slate-400">Need restocking</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-amber-300 font-bold uppercase">Pending Orders</div>
            <div className="text-2xl font-black text-amber-400 mt-0.5">
              {pendingOrders.length}
            </div>
            <div className="text-[11px] text-slate-400">Awaiting fulfillment</div>
          </div>
        </div>
      </div>

      {/* Tabs Bar & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'inventory'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Boxes className="w-4 h-4" />
            <span>Inventory Management ({inventoryList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'orders'
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Incoming Patient Orders ({pharmacyOrders.length})</span>
            {pendingOrders.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-500 text-white font-black">
                {pendingOrders.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'inventory' && (
          <button
            onClick={() => setAddModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Medicine to Store</span>
          </button>
        )}
      </div>

      {/* TAB 1: INVENTORY TABLE */}
      {activeTab === 'inventory' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Medicine Stock & Pricing Editor
              </h2>
              <p className="text-xs text-slate-500">
                Changes made here immediately update customer search results and pricing.
              </p>
            </div>

            {/* Search filter in table */}
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search stock..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[11px] border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Medicine Name</th>
                  <th className="py-3 px-4">Dosage / Category</th>
                  <th className="py-3 px-4">Stock Quantity</th>
                  <th className="py-3 px-4">Price ($)</th>
                  <th className="py-3 px-4">Availability</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInventory.map(({ medicine, item }) => {
                  const isEditing = editingItemId === item.id;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      
                      {/* Name */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{medicine.name}</div>
                        <div className="text-[11px] text-slate-500">
                          Generic: {medicine.genericName}
                        </div>
                      </td>

                      {/* Dosage & Category */}
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-700">{medicine.dosage}</span>
                        <div className="text-[11px] text-slate-400">{medicine.category}</div>
                      </td>

                      {/* Stock Quantity */}
                      <td className="py-3.5 px-4">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            value={editStock}
                            onChange={(e) => setEditStock(parseInt(e.target.value, 10) || 0)}
                            className="w-20 p-1.5 rounded-lg border border-teal-500 text-xs font-bold text-slate-900 bg-white"
                          />
                        ) : (
                          <span
                            className={`font-extrabold ${
                              item.stockQuantity === 0 ? 'text-rose-600' : 'text-slate-900'
                            }`}
                          >
                            {item.stockQuantity} units
                          </span>
                        )}
                      </td>

                      {/* Price */}
                      <td className="py-3.5 px-4">
                        {isEditing ? (
                          <input
                            type="number"
                            step="0.10"
                            min="0"
                            value={editPrice}
                            onChange={(e) => setEditPrice(parseFloat(e.target.value) || 0)}
                            className="w-20 p-1.5 rounded-lg border border-teal-500 text-xs font-bold text-slate-900 bg-white"
                          />
                        ) : (
                          <span className="font-extrabold text-teal-800 text-sm">
                            ${item.price.toFixed(2)}
                          </span>
                        )}
                      </td>

                      {/* Availability */}
                      <td className="py-3.5 px-4">
                        {isEditing ? (
                          <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold">
                            <input
                              type="checkbox"
                              checked={editAvailable}
                              onChange={(e) => setEditAvailable(e.target.checked)}
                              className="rounded text-teal-600"
                            />
                            <span>{editAvailable ? 'In Stock' : 'Out of Stock'}</span>
                          </label>
                        ) : item.isAvailable && item.stockQuantity > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>In Stock</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                            <XCircle className="w-3 h-3" />
                            <span>Out of Stock</span>
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleSaveEdit(medicine.id)}
                              className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-bold text-xs shadow-xs flex items-center gap-1"
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={() => setEditingItemId(null)}
                              className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleStartEdit(item)}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 rounded-lg text-xs font-bold border border-slate-200 transition flex items-center gap-1 ml-auto"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Edit Stock</span>
                          </button>
                        )}
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: INCOMING ORDERS FOR THIS PHARMACY */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-lg font-extrabold text-slate-900">
              Incoming Prescription Orders
            </h2>
            <p className="text-xs text-slate-500">
              Update order progress status as you prepare and dispatch medications.
            </p>
          </div>

          {pharmacyOrders.length > 0 ? (
            <div className="space-y-4">
              {pharmacyOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-slate-900">
                          Order #{order.orderNumber}
                        </span>
                        <span className="text-xs text-slate-500">
                          by {order.customerName} ({order.customerPhone})
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {order.deliveryAddress} • ({order.deliveryType === 'delivery' ? 'Home Delivery' : 'Pickup'})
                      </div>
                    </div>

                    {/* Status Changer Select */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-700">Status:</span>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as OrderStatus)
                        }
                        className="p-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        {orderStatuses.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1.5 text-xs">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between text-slate-700">
                        <span>
                          {it.quantity}x <strong>{it.medicine.name}</strong> ({it.medicine.dosage})
                        </span>
                        <span className="font-bold">${(it.unitPrice * it.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="pt-1.5 border-t border-slate-100 flex justify-between font-extrabold text-slate-900">
                      <span>Total Amount:</span>
                      <span className="text-teal-700">${order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-xs text-slate-400">
              No orders received for this pharmacy yet.
            </div>
          )}
        </div>
      )}

      {/* Add New Medicine Modal */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add New Medicine to Catalog & Stock"
        subtitle={`Adding to ${currentPharmacy.name} inventory.`}
        maxWidth="lg"
      >
        <form onSubmit={handleAddMedicineSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Medicine Commercial Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Paracetamol Extra 500mg"
                value={newMedName}
                onChange={(e) => setNewMedName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Generic / Active Formula *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Acetaminophen / Paracetamol"
                value={newGenericName}
                onChange={(e) => setNewGenericName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
              >
                <option value="Pain & Fever">Pain & Fever</option>
                <option value="Antibiotics">Antibiotics</option>
                <option value="Gastrointestinal">Gastrointestinal</option>
                <option value="Allergy & Respiratory">Allergy & Respiratory</option>
                <option value="Cardiovascular">Cardiovascular</option>
                <option value="Diabetes">Diabetes</option>
                <option value="Vitamins & Supplements">Vitamins & Supplements</option>
                <option value="First Aid & Topicals">First Aid & Topicals</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Form</label>
              <select
                value={newForm}
                onChange={(e) => setNewForm(e.target.value as any)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
              >
                <option value="Tablet">Tablet</option>
                <option value="Capsule">Capsule</option>
                <option value="Syrup">Syrup</option>
                <option value="Drops">Drops</option>
                <option value="Inhaler">Inhaler</option>
                <option value="Ointment">Ointment</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Dosage</label>
              <input
                type="text"
                placeholder="e.g. 500mg"
                value={newDosage}
                onChange={(e) => setNewDosage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Store Price ($) *
              </label>
              <input
                type="number"
                step="0.10"
                min="0.1"
                required
                value={newPrice}
                onChange={(e) => setNewPrice(parseFloat(e.target.value) || 0)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Initial Stock Quantity *
              </label>
              <input
                type="number"
                min="1"
                required
                value={newStock}
                onChange={(e) => setNewStock(parseInt(e.target.value, 10) || 1)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <input
              type="text"
              placeholder="e.g. Relief of mild to moderate pain and headache."
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={newPrescriptionRequired}
                onChange={(e) => setNewPrescriptionRequired(e.target.checked)}
                className="w-4 h-4 rounded text-teal-600"
              />
              <span className="text-xs font-semibold text-slate-700">
                Prescription Required (Rx)
              </span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20"
            >
              Add Medicine
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
