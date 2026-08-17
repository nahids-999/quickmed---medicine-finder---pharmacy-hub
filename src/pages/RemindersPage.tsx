import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bell,
  Clock,
  Plus,
  Pill,
  Calendar,
  Utensils,
  CheckCircle2,
  AlertCircle,
  Volume2,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MedicineReminder, ReminderFrequency, FoodTiming } from '../types';
import { ReminderCard } from '../components/ReminderCard';
import { Modal } from '../components/Modal';

export const RemindersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const {
    reminders,
    addReminder,
    updateReminder,
    medicines,
    showToast,
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState<MedicineReminder | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'completed'>('all');

  // Form states
  const [medicineName, setMedicineName] = useState('');
  const [dosage, setDosage] = useState('1 Tablet (500mg)');
  const [reminderTime, setReminderTime] = useState('08:00');
  const [secondaryTime, setSecondaryTime] = useState('20:00');
  const [frequency, setFrequency] = useState<ReminderFrequency>('Once daily');
  const [foodTiming, setFoodTiming] = useState<FoodTiming>('After food');
  const [notes, setNotes] = useState('');

  // Autocomplete suggestions for medicine name in modal
  const [showMedsList, setShowMedsList] = useState(false);

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
      handleOpenAddModal();
    }
  }, [searchParams]);

  const handleOpenAddModal = () => {
    setEditingReminder(null);
    setMedicineName('');
    setDosage('1 Tablet (500mg)');
    setReminderTime('08:00');
    setSecondaryTime('20:00');
    setFrequency('Once daily');
    setFoodTiming('After food');
    setNotes('');
    setModalOpen(true);
  };

  const handleOpenEditModal = (reminder: MedicineReminder) => {
    setEditingReminder(reminder);
    setMedicineName(reminder.medicineName);
    setDosage(reminder.dosage);
    setReminderTime(reminder.reminderTime);
    setSecondaryTime(reminder.secondaryTime || '20:00');
    setFrequency(reminder.frequency);
    setFoodTiming(reminder.foodTiming);
    setNotes(reminder.notes || '');
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicineName.trim()) {
      showToast('Medicine Required', 'Please provide a medicine name.', 'error');
      return;
    }

    if (editingReminder) {
      updateReminder(editingReminder.id, {
        medicineName: medicineName.trim(),
        dosage: dosage.trim(),
        reminderTime,
        secondaryTime: frequency === 'Twice daily' ? secondaryTime : undefined,
        frequency,
        foodTiming,
        notes: notes.trim(),
      });
    } else {
      addReminder({
        medicineName: medicineName.trim(),
        dosage: dosage.trim(),
        reminderTime,
        secondaryTime: frequency === 'Twice daily' ? secondaryTime : undefined,
        frequency,
        foodTiming,
        notes: notes.trim(),
        isActive: true,
        startDate: new Date().toISOString().split('T')[0],
      });
    }

    setModalOpen(false);
  };

  // Test Alarm Sound & Notification Trigger Simulation
  const handleTestAlert = () => {
    showToast(
      '🔔 Medicine Dose Due Now!',
      'Demo Alarm: Time to take Paracetamol 500mg after breakfast.',
      'warning',
      6000
    );

    // Audio beeper using Web Audio API
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } catch {
      // AudioContext unavailable
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];

  const filteredReminders = reminders.filter((r) => {
    if (activeTab === 'active') return r.isActive;
    if (activeTab === 'completed') return r.lastTakenDate === todayStr;
    return true;
  });

  const takenCountToday = reminders.filter((r) => r.lastTakenDate === todayStr).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-4 border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
              <Bell className="w-3.5 h-3.5 text-blue-400" />
              <span>Smart Pill Tracker & Dose Alarms</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Medicine Reminders
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              Keep your medication schedule on track. Receive reminders with specific meal instructions and log every dose.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleTestAlert}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4 text-blue-300" />
              <span>Test Notification Sound</span>
            </button>

            <button
              onClick={handleOpenAddModal}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm shadow-blue-500/20 transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Reminder</span>
            </button>
          </div>
        </div>

        {/* Progress Tracker Summary */}
        <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-blue-300 font-bold uppercase">Total Scheduled</div>
            <div className="text-xl font-black text-white mt-0.5">{reminders.length} Meds</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[11px] text-blue-300 font-bold uppercase">Active Today</div>
            <div className="text-xl font-black text-white mt-0.5">
              {reminders.filter((r) => r.isActive).length} Active
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 col-span-2 sm:col-span-1">
            <div className="text-[11px] text-blue-300 font-bold uppercase">Taken Today</div>
            <div className="text-xl font-black text-emerald-400 mt-0.5">
              {takenCountToday} Logged
            </div>
          </div>
        </div>
      </div>

      {/* Tabs & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'all'
                ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Reminders ({reminders.length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'active'
                ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Active Only ({reminders.filter((r) => r.isActive).length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'completed'
                ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Taken Today ({takenCountToday})
          </button>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 mr-2"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Schedule</span>
        </button>
      </div>

      {/* Reminders List Grid */}
      {filteredReminders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReminders.map((reminder) => (
            <ReminderCard
              key={reminder.id}
              reminder={reminder}
              onEdit={handleOpenEditModal}
            />
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-3xl bg-white border border-slate-200 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
            <Bell className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-lg font-bold text-slate-900">No Reminders Found</h3>
            <p className="text-xs text-slate-500 font-normal">
              {activeTab === 'all'
                ? "You haven't set up any medicine reminders yet. Add your daily medications to get notified on time."
                : 'No reminders match the selected filter.'}
            </p>
          </div>
          <button
            onClick={handleOpenAddModal}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-blue-500/20"
          >
            + Create First Reminder
          </button>
        </div>
      )}

      {/* Add / Edit Reminder Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingReminder ? 'Edit Medicine Reminder' : 'Set New Medicine Reminder'}
        subtitle="Configure time, dosage amount, and dietary instructions."
        maxWidth="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          
          {/* Medicine Name with catalog search suggestions */}
          <div className="relative">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Medicine Name *
            </label>
            <div className="relative">
              <Pill className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="e.g. Paracetamol Extra, Amoxicillin"
                value={medicineName}
                onChange={(e) => {
                  setMedicineName(e.target.value);
                  setShowMedsList(true);
                }}
                onFocus={() => setShowMedsList(true)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Suggestions dropdown */}
            {showMedsList && medicineName.trim() && (
              <div className="absolute left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-slate-200 z-20 max-h-40 overflow-y-auto p-1 text-xs">
                {medicines
                  .filter((m) =>
                    m.name.toLowerCase().includes(medicineName.toLowerCase()) ||
                    m.genericName.toLowerCase().includes(medicineName.toLowerCase())
                  )
                  .slice(0, 4)
                  .map((med) => (
                    <button
                      key={med.id}
                      type="button"
                      onClick={() => {
                        setMedicineName(med.name);
                        setDosage(med.dosage);
                        setShowMedsList(false);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-blue-50 rounded-lg transition"
                    >
                      <div className="font-bold text-slate-800">{med.name}</div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        Generic: {med.genericName} • {med.dosage}
                      </div>
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* Dosage */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Dosage to Take *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 1 Tablet (500mg), 10ml, 2 Puffs"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Times & Frequency */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Primary Alarm Time *
              </label>
              <input
                type="time"
                required
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Frequency
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Once daily">Once daily</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Three times daily">Three times daily</option>
                <option value="Every 8 hours">Every 8 hours</option>
                <option value="Every 12 hours">Every 12 hours</option>
                <option value="As needed">As needed</option>
                <option value="Weekly">Weekly</option>
              </select>
            </div>
          </div>

          {frequency === 'Twice daily' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Evening / Second Alarm Time
              </label>
              <input
                type="time"
                value={secondaryTime}
                onChange={(e) => setSecondaryTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Food Timing */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Food & Dietary Timing
            </label>
            <select
              value={foodTiming}
              onChange={(e) => setFoodTiming(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="After food">After food (Post-Meal)</option>
              <option value="Before food">Before food (Pre-Meal)</option>
              <option value="With food">With food / Along with meal</option>
              <option value="Anytime / Empty stomach">Anytime / Empty stomach</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Notes & Instructions (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Drink full glass of water, finish 5-day course"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-2 pt-3 border-t">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-blue-500/20"
            >
              {editingReminder ? 'Update Reminder' : 'Save Reminder'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
