import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User as UserIcon,
  ShoppingBag,
  Bell,
  Heart,
  Search,
  Clock,
  MapPin,
  Building2,
  Trash2,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Pill,
  ExternalLink,
  Edit3,
  Phone,
  Mail,
  Activity,
  AlertTriangle,
  LogOut,
  UserCheck,
  Plus,
  X,
  Lock,
  UserPlus,
  LogIn
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { OrderCard } from '../components/OrderCard';
import { ReminderCard } from '../components/ReminderCard';
import { PharmacyCard } from '../components/PharmacyCard';
import { AVAILABLE_LOCATIONS } from '../data/mockData';

export const UserDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentUser,
    users,
    loginUser,
    logoutUser,
    updateUserProfile,
    deleteUserAccount,
    orders,
    reminders,
    pharmacies,
    favoritePharmacyIds,
    recentSearches,
    clearRecentSearches,
    selectedLocation,
    resetAllData,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'reminders' | 'favorites' | 'health_card' | 'searches'>('overview');
  const [editModalOpen, setEditModalOpen] = useState(false);

  // Edit profile form state
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editAddress, setEditAddress] = useState(currentUser?.primaryAddress || '');
  const [editArea, setEditArea] = useState(currentUser?.area || selectedLocation);
  const [editBloodGroup, setEditBloodGroup] = useState(currentUser?.bloodGroup || 'O+');
  const [editEmergency, setEditEmergency] = useState(currentUser?.emergencyContact || '');
  const [editAllergies, setEditAllergies] = useState<string[]>(currentUser?.allergies || []);
  const [allergyInput, setAllergyInput] = useState('');
  const [editConditions, setEditConditions] = useState<string[]>(currentUser?.chronicConditions || []);
  const [conditionInput, setConditionInput] = useState('');

  const activeOrders = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled');
  const favoritePharmacies = pharmacies.filter((p) => favoritePharmacyIds.includes(p.id));
  const activeReminders = reminders.filter((r) => r.isActive);

  const handleOpenEdit = () => {
    if (currentUser) {
      setEditName(currentUser.name);
      setEditPhone(currentUser.phone);
      setEditAddress(currentUser.primaryAddress);
      setEditArea(currentUser.area || selectedLocation);
      setEditBloodGroup(currentUser.bloodGroup || 'O+');
      setEditEmergency(currentUser.emergencyContact || '');
      setEditAllergies(currentUser.allergies || []);
      setEditConditions(currentUser.chronicConditions || []);
      setEditModalOpen(true);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: editName,
      phone: editPhone,
      primaryAddress: editAddress,
      area: editArea,
      bloodGroup: editBloodGroup,
      emergencyContact: editEmergency,
      allergies: editAllergies,
      chronicConditions: editConditions,
    });
    setEditModalOpen(false);
  };

  const handleAddAllergy = (e: React.FormEvent) => {
    e.preventDefault();
    if (allergyInput.trim() && !editAllergies.includes(allergyInput.trim())) {
      setEditAllergies([...editAllergies, allergyInput.trim()]);
      setAllergyInput('');
    }
  };

  const handleAddCondition = (e: React.FormEvent) => {
    e.preventDefault();
    if (conditionInput.trim() && !editConditions.includes(conditionInput.trim())) {
      setEditConditions([...editConditions, conditionInput.trim()]);
      setConditionInput('');
    }
  };

  // If not logged in
  if (!currentUser) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center shadow-inner">
          <UserIcon className="w-10 h-10" />
        </div>
        <div className="space-y-2 max-w-md mx-auto">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Account Required
          </h1>
          <p className="text-sm text-slate-500 font-normal">
            Please sign in or register to access your personal medicine dashboard, emergency health card, and prescription tracking.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/login"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-blue-500/20 transition flex items-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In to Existing Account</span>
          </Link>
          <Link
            to="/register"
            className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Free Account</span>
          </Link>
        </div>
      </div>
    );
  }

  const initials = currentUser.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* User Header Profile Card */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-6 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white">{currentUser.name}</h1>
                <span className="px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 text-[10px] font-bold border border-blue-400/30 uppercase">
                  {currentUser.role === 'pharmacy_owner' ? 'Pharmacy Partner' : 'Verified Patient'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-1">
                <span className="flex items-center gap-1">
                  <Mail className="w-3 h-3 text-blue-400" />
                  <span>{currentUser.email}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-blue-400" />
                  <span>{currentUser.phone}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-blue-400" />
                  <span>{currentUser.area || selectedLocation}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleOpenEdit}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm shadow-blue-500/20 transition flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile & Health Card</span>
            </button>

            <button
              onClick={logoutUser}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white font-bold text-xs border border-white/15 transition flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Top 4 Metric KPI Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div
            onClick={() => setActiveTab('orders')}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition cursor-pointer"
          >
            <div className="flex items-center justify-between text-blue-400 mb-1">
              <ShoppingBag className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Orders</span>
            </div>
            <div className="text-2xl font-black text-white">{orders.length}</div>
            <div className="text-[11px] text-blue-300 font-medium">{activeOrders.length} active in-flight</div>
          </div>

          <div
            onClick={() => setActiveTab('reminders')}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition cursor-pointer"
          >
            <div className="flex items-center justify-between text-amber-400 mb-1">
              <Bell className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Reminders</span>
            </div>
            <div className="text-2xl font-black text-white">{reminders.length}</div>
            <div className="text-[11px] text-amber-300 font-medium">{activeReminders.length} active alarms</div>
          </div>

          <div
            onClick={() => setActiveTab('health_card')}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition cursor-pointer"
          >
            <div className="flex items-center justify-between text-rose-400 mb-1">
              <Activity className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Blood & Health</span>
            </div>
            <div className="text-2xl font-black text-white">{currentUser.bloodGroup || 'O+'}</div>
            <div className="text-[11px] text-rose-300 font-medium">{currentUser.allergies?.length || 0} allergy alerts</div>
          </div>

          <div
            onClick={() => setActiveTab('favorites')}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition cursor-pointer"
          >
            <div className="flex items-center justify-between text-emerald-400 mb-1">
              <Heart className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Saved</span>
            </div>
            <div className="text-2xl font-black text-white">{favoritePharmacies.length}</div>
            <div className="text-[11px] text-emerald-300 font-medium">Favorite chemists</div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap items-center gap-1.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'overview'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Dashboard Overview
        </button>
        <button
          onClick={() => setActiveTab('health_card')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'health_card'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Emergency Health Card
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'orders'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          My Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('reminders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'reminders'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Medicine Reminders ({reminders.length})
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'favorites'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Saved Pharmacies ({favoritePharmacies.length})
        </button>
        <button
          onClick={() => setActiveTab('searches')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'searches'
              ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Recent Searches ({recentSearches.length})
        </button>
      </div>

      {/* Tab Content: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Health Card Preview Callout */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-lg border border-rose-100">
                {currentUser.bloodGroup || 'O+'}
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <span>Emergency Health Card Info</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </h3>
                <p className="text-xs text-slate-500 font-normal mt-0.5">
                  Emergency: <strong className="text-slate-700">{currentUser.emergencyContact || 'Not set'}</strong> • Primary: {currentUser.primaryAddress}
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('health_card')}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
            >
              View Full Card Details
            </button>
          </div>

          {/* Active Orders Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-blue-600" />
                <span>Current In-Flight Orders</span>
              </h2>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                View all ({orders.length})
              </button>
            </div>

            {activeOrders.length > 0 ? (
              <div className="space-y-4">
                {activeOrders.slice(0, 2).map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-white border border-slate-200 text-center text-xs text-slate-500 font-normal">
                No orders currently in flight.
              </div>
            )}
          </div>

          {/* Today's Pill Schedule */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <span>Today's Medicine Reminders</span>
              </h2>
              <Link to="/reminders" className="text-xs font-bold text-blue-600 hover:underline">
                Manage all ({reminders.length})
              </Link>
            </div>

            {activeReminders.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeReminders.slice(0, 3).map((rem) => (
                  <ReminderCard key={rem.id} reminder={rem} />
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-white border border-slate-200 text-center text-xs text-slate-500 font-normal">
                No active medicine reminders set for today.
              </div>
            )}
          </div>

          {/* Saved Pharmacies Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                <span>Saved Pharmacies</span>
              </h2>
              <Link to="/pharmacies" className="text-xs font-bold text-blue-600 hover:underline">
                Explore nearby
              </Link>
            </div>

            {favoritePharmacies.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {favoritePharmacies.map((p) => (
                  <PharmacyCard key={p.id} pharmacy={p} />
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-white border border-slate-200 text-center text-xs text-slate-500 font-normal">
                You haven't marked any pharmacies as favorites yet. Click the heart icon on any pharmacy card to save it.
              </div>
            )}
          </div>

        </div>
      )}

      {/* Tab Content: HEALTH CARD */}
      {activeTab === 'health_card' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-rose-600" />
                <span>Digital Emergency Health Profile</span>
              </h2>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                This information helps verify prescription compatibility and provides emergency care responders with vital clinical data.
              </p>
            </div>
            <button
              onClick={handleOpenEdit}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition"
            >
              Edit Card Data
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700">Blood Group</div>
              <div className="text-2xl font-black text-rose-900">{currentUser.bloodGroup || 'O Positive (O+)'}</div>
              <div className="text-[11px] text-rose-600 font-medium">Standard compatibility verified</div>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">Emergency Contact</div>
              <div className="text-sm font-bold text-blue-900 mt-1">{currentUser.emergencyContact || 'None listed'}</div>
              <div className="text-[11px] text-blue-600 font-medium">Auto-dial available for emergency medics</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">Registered Delivery Location</div>
              <div className="text-xs font-bold text-slate-900 mt-1">{currentUser.primaryAddress}</div>
              <div className="text-[11px] text-slate-500 font-medium">{currentUser.area || selectedLocation}</div>
            </div>
          </div>

          {/* Allergies and Chronic Conditions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xs uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Drug & Substance Allergies</span>
                </h3>
                <span className="text-[11px] font-bold text-slate-400">
                  {currentUser.allergies?.length || 0} Registered
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentUser.allergies && currentUser.allergies.length > 0 ? (
                  currentUser.allergies.map((alg) => (
                    <span
                      key={alg}
                      className="px-3 py-1 rounded-xl bg-rose-100/70 text-rose-800 text-xs font-bold border border-rose-200"
                    >
                      ⚠️ {alg}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400">No known drug allergies specified.</span>
                )}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xs uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                  <Pill className="w-3.5 h-3.5" />
                  <span>Chronic Health Conditions</span>
                </h3>
                <span className="text-[11px] font-bold text-slate-400">
                  {currentUser.chronicConditions?.length || 0} Registered
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentUser.chronicConditions && currentUser.chronicConditions.length > 0 ? (
                  currentUser.chronicConditions.map((cond) => (
                    <span
                      key={cond}
                      className="px-3 py-1 rounded-xl bg-blue-100/70 text-blue-800 text-xs font-bold border border-blue-200"
                    >
                      🩺 {cond}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400">No chronic health conditions listed.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Your Complete Order History</h2>
            <Link
              to="/medicines"
              className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
            >
              <span>+ Place new order</span>
            </Link>
          </div>
          {orders.length > 0 ? (
            <div className="space-y-4">
              {orders.map((o) => (
                <OrderCard key={o.id} order={o} />
              ))}
            </div>
          ) : (
            <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center text-xs text-slate-500 font-normal">
              No orders placed yet.
            </div>
          )}
        </div>
      )}

      {/* Tab Content: REMINDERS */}
      {activeTab === 'reminders' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Saved Medicine Reminders</h2>
            <Link
              to="/reminders"
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              + Add new schedule
            </Link>
          </div>
          {reminders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reminders.map((r) => (
                <ReminderCard key={r.id} reminder={r} />
              ))}
            </div>
          ) : (
            <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center text-xs text-slate-500 font-normal">
              No reminders created yet.
            </div>
          )}
        </div>
      )}

      {/* Tab Content: FAVORITES */}
      {activeTab === 'favorites' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Your Favorite Pharmacies</h2>
            <Link to="/pharmacies" className="text-xs font-bold text-blue-600 hover:underline">
              Find more nearby
            </Link>
          </div>
          {favoritePharmacies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {favoritePharmacies.map((p) => (
                <PharmacyCard key={p.id} pharmacy={p} />
              ))}
            </div>
          ) : (
            <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center text-xs text-slate-500 font-normal">
              No favorite pharmacies saved yet. Click the heart icon on any pharmacy card to save it.
            </div>
          )}
        </div>
      )}

      {/* Tab Content: SEARCHES */}
      {activeTab === 'searches' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recent Search Activity</h2>
              <p className="text-xs text-slate-500 font-normal">
                Quickly re-run previous medicine searches.
              </p>
            </div>
            {recentSearches.length > 0 && (
              <button
                onClick={clearRecentSearches}
                className="text-xs text-rose-600 hover:underline font-bold flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Searches</span>
              </button>
            )}
          </div>

          {recentSearches.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {recentSearches.map((s) => (
                <div
                  key={s.id}
                  className="py-3 flex items-center justify-between hover:bg-slate-50/80 px-2 rounded-xl transition cursor-pointer"
                  onClick={() => navigate(`/medicines?q=${encodeURIComponent(s.query)}`)}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
                      <Search className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-sm text-slate-900">{s.query}</span>
                      <div className="text-xs text-slate-400 font-medium">
                        Near: {s.location} • {new Date(s.timestamp).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <button className="text-xs font-bold text-blue-600 flex items-center gap-1">
                    <span>Search</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-400 font-normal">
              No recent searches recorded yet.
            </div>
          )}
        </div>
      )}

      {/* Edit Profile & Health Card Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-black text-lg text-slate-900 flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-blue-600" />
                <span>Edit Profile & Health Details</span>
              </h3>
              <button
                onClick={() => setEditModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Delivery Address</label>
                <input
                  type="text"
                  required
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Area / Location Zone</label>
                  <select
                    value={editArea}
                    onChange={(e) => setEditArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {AVAILABLE_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Blood Group</label>
                  <select
                    value={editBloodGroup}
                    onChange={(e) => setEditBloodGroup(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="A+">A Positive (A+)</option>
                    <option value="A-">A Negative (A-)</option>
                    <option value="B+">B Positive (B+)</option>
                    <option value="B-">B Negative (B-)</option>
                    <option value="O+">O Positive (O+)</option>
                    <option value="O-">O Negative (O-)</option>
                    <option value="AB+">AB Positive (AB+)</option>
                    <option value="AB-">AB Negative (AB-)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Emergency Contact</label>
                <input
                  type="text"
                  placeholder="e.g. +1 (555) 987-6543 (Emily Morgan - Spouse)"
                  value={editEmergency}
                  onChange={(e) => setEditEmergency(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Allergies tag manager */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Drug Allergies</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {editAllergies.map((alg) => (
                    <span key={alg} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
                      {alg}
                      <button
                        type="button"
                        onClick={() => setEditAllergies(editAllergies.filter((a) => a !== alg))}
                        className="text-rose-500 hover:text-rose-800"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add allergy..."
                    value={allergyInput}
                    onChange={(e) => setAllergyInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (allergyInput.trim() && !editAllergies.includes(allergyInput.trim())) {
                        setEditAllergies([...editAllergies, allergyInput.trim()]);
                        setAllergyInput('');
                      }
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs shadow-blue-500/20"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
