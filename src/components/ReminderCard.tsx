import React, { useState } from 'react';
import {
  Bell,
  Clock,
  Pill,
  Utensils,
  CheckCircle2,
  Trash2,
  Edit3,
  Calendar,
  AlertCircle,
  Volume2
} from 'lucide-react';
import { MedicineReminder } from '../types';
import { useApp } from '../context/AppContext';
import { Modal } from './Modal';

interface ReminderCardProps {
  reminder: MedicineReminder;
  onEdit?: (reminder: MedicineReminder) => void;
}

export const ReminderCard: React.FC<ReminderCardProps> = ({ reminder, onEdit }) => {
  const { toggleReminder, deleteReminder, markReminderTaken } = useApp();
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const todayStr = new Date().toISOString().split('T')[0];
  const isTakenToday = reminder.lastTakenDate === todayStr;

  // Format time (e.g. "08:00" -> "8:00 AM")
  const formatTime = (timeStr: string) => {
    if (!timeStr) return '';
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const formattedH = h % 12 || 12;
    return `${formattedH}:${minutes} ${ampm}`;
  };

  const getFoodTimingBadge = (timing: string) => {
    if (timing.includes('Before')) {
      return 'bg-amber-50 text-amber-800 border-amber-200';
    }
    if (timing.includes('After')) {
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    }
    if (timing.includes('With')) {
      return 'bg-blue-50 text-blue-800 border-blue-200';
    }
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };

  return (
    <>
      <div
        className={`bg-white rounded-2xl border transition duration-200 p-5 flex flex-col justify-between shadow-xs hover:shadow-md ${
          reminder.isActive
            ? isTakenToday
              ? 'border-emerald-200 bg-emerald-50/20'
              : 'border-slate-200 hover:border-blue-300'
            : 'border-slate-200 opacity-70 bg-slate-50/60'
        }`}
      >
        <div>
          {/* Header Row: Time & Toggle Switch */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <div
                className={`p-2 rounded-xl flex items-center justify-center ${
                  reminder.isActive
                    ? 'bg-blue-50 text-blue-600 border border-blue-200'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="font-black text-xl text-slate-900 leading-none">
                  {formatTime(reminder.reminderTime)}
                </div>
                {reminder.secondaryTime && (
                  <div className="text-xs text-slate-500 font-bold mt-0.5">
                    & {formatTime(reminder.secondaryTime)}
                  </div>
                )}
              </div>
            </div>

            {/* Toggle Active Switch */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-slate-400">
                {reminder.isActive ? 'Active' : 'Paused'}
              </span>
              <button
                type="button"
                onClick={() => toggleReminder(reminder.id)}
                className={`w-11 h-6 flex items-center rounded-full p-1 transition duration-200 ${
                  reminder.isActive ? 'bg-blue-600' : 'bg-slate-300'
                }`}
                aria-label="Toggle reminder active status"
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-200 ${
                    reminder.isActive ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Medicine Name & Dosage */}
          <div className="mt-2">
            <h4 className="font-bold text-base text-slate-900 leading-snug flex items-center gap-1.5">
              <Pill className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{reminder.medicineName}</span>
            </h4>
            <p className="text-xs text-slate-600 font-semibold mt-0.5 pl-5.5">
              Dose: <span className="text-slate-900">{reminder.dosage}</span>
            </p>
          </div>

          {/* Badges: Frequency & Food Timing */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
              <Calendar className="w-3 h-3 text-slate-500" />
              {reminder.frequency}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${getFoodTimingBadge(
                reminder.foodTiming
              )}`}
            >
              <Utensils className="w-3 h-3" />
              {reminder.foodTiming}
            </span>
          </div>

          {/* Notes if any */}
          {reminder.notes && (
            <div className="mt-3 p-2.5 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-200 leading-relaxed italic">
              "{reminder.notes}"
            </div>
          )}
        </div>

        {/* Action Bottom Row */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {/* Taken Status Button */}
          <button
            type="button"
            onClick={() => markReminderTaken(reminder.id)}
            disabled={!reminder.isActive}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition shadow-xs ${
              isTakenToday
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isTakenToday ? 'Taken Today ✓' : 'Mark as Taken'}</span>
          </button>

          <div className="flex items-center gap-1">
            {reminder.takenHistory && reminder.takenHistory.length > 0 && (
              <button
                type="button"
                onClick={() => setHistoryOpen(true)}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg text-xs font-bold transition"
                title="View intake history"
              >
                History ({reminder.takenHistory.length})
              </button>
            )}

            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(reminder)}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
                title="Edit reminder"
                aria-label="Edit reminder"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setDeleteConfirmOpen(true)}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
              title="Delete reminder"
              aria-label="Delete reminder"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        title="Delete Reminder?"
        subtitle="This will permanently delete this medicine reminder schedule."
        maxWidth="sm"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600">
            Are you sure you want to remove the reminder for{' '}
            <strong className="text-slate-800">{reminder.medicineName}</strong> (
            {reminder.reminderTime})?
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDeleteConfirmOpen(false)}
              className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                deleteReminder(reminder.id);
                setDeleteConfirmOpen(false);
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>

      {/* History Modal */}
      <Modal
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        title={`${reminder.medicineName} - Intake Log`}
        subtitle="Record of doses marked as taken"
        maxWidth="sm"
      >
        <div className="space-y-3">
          {reminder.takenHistory && reminder.takenHistory.length > 0 ? (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {reminder.takenHistory.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                >
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {item.date}
                  </span>
                  <span className="text-slate-500 font-mono">{item.time}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 text-center py-4">No taken history yet.</p>
          )}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setHistoryOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
