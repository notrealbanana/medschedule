import React, { useState } from 'react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import type { MedEntry, TimeOfDay } from '../hooks/useSchedule';
import { MedEntryForm } from './MedEntryForm';

interface Props {
  date: Date;
  entries: MedEntry[];
  onAdd: (entry: Omit<MedEntry, 'id'>) => void;
  onUpdate: (id: string, patch: Partial<MedEntry>) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const TIME_LABEL: Record<TimeOfDay, { label: string; icon: string; color: string }> = {
  morning: { label: 'Утро', icon: '🌅', color: 'bg-amber-50 border-amber-200 text-amber-800' },
  afternoon: { label: 'День', icon: '☀️', color: 'bg-yellow-50 border-yellow-200 text-yellow-800' },
  evening: { label: 'Вечер', icon: '🌙', color: 'bg-indigo-50 border-indigo-200 text-indigo-800' },
  anytime: { label: 'Любое', icon: '⏰', color: 'bg-gray-50 border-gray-200 text-gray-700' },
};

export function DayPanel({ date, entries, onAdd, onUpdate, onDelete, onClose }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const dateLabel = format(date, 'd MMMM yyyy', { locale: ru });
  const dayOfWeek = format(date, 'EEEE', { locale: ru });
  const takenCount = entries.filter(e => e.taken).length;

  const grouped = entries.reduce<Record<TimeOfDay, MedEntry[]>>((acc, e) => {
    acc[e.time] = [...(acc[e.time] ?? []), e];
    return acc;
  }, { morning: [], afternoon: [], evening: [], anytime: [] });

  const timeOrder: TimeOfDay[] = ['morning', 'afternoon', 'evening', 'anytime'];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <p className="text-xs text-gray-400 capitalize">{dayOfWeek}</p>
          <h2 className="text-lg font-bold text-gray-800">{dateLabel}</h2>
          {entries.length > 0 && (
            <p className="text-xs text-gray-500 mt-0.5">
              {takenCount}/{entries.length} принято
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {entries.length === 0 && !showForm && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center mb-3">
              <span className="text-3xl">💊</span>
            </div>
            <p className="text-sm font-medium text-gray-500">Нет записей на этот день</p>
            <p className="text-xs text-gray-400 mt-1">Добавьте первый препарат</p>
          </div>
        )}

        {/* Time-grouped entries */}
        {timeOrder.map(timeKey => {
          const group = grouped[timeKey];
          if (!group.length) return null;
          const meta = TIME_LABEL[timeKey];
          return (
            <div key={timeKey}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">{meta.icon}</span>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{meta.label}</span>
              </div>
              <div className="space-y-2">
                {group.map(entry => (
                  <MedEntryCard
                    key={entry.id}
                    entry={entry}
                    onToggle={() => onUpdate(entry.id, { taken: !entry.taken })}
                    onDelete={() => onDelete(entry.id)}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {/* Add form */}
        {showForm && (
          <div className="border border-green-200 rounded-xl p-4 bg-[#F1F8E9]">
            <p className="text-xs font-semibold text-green-700 mb-3">Новый препарат</p>
            <MedEntryForm
              onAdd={entry => { onAdd(entry); setShowForm(false); }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}
      </div>

      {/* Footer */}
      {!showForm && (
        <div className="px-5 py-4 border-t border-gray-100">
          <button
            onClick={() => setShowForm(true)}
            className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Добавить препарат
          </button>
        </div>
      )}
    </div>
  );
}

function MedEntryCard({
  entry,
  onToggle,
  onDelete,
}: {
  entry: MedEntry;
  onToggle: () => void;
  onDelete: () => void;
}) {
  return (
    <div className={`rounded-xl border p-3 transition-all ${
      entry.taken
        ? 'border-green-200 bg-[#F1F8E9] opacity-75'
        : 'border-gray-200 bg-white hover:border-green-200'
    }`}>
      <div className="flex items-start gap-3">
        <button
          onClick={onToggle}
          className={`mt-0.5 w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all ${
            entry.taken
              ? 'bg-primary border-primary'
              : 'border-gray-300 hover:border-primary'
          }`}
        >
          {entry.taken && (
            <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </button>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold leading-tight ${entry.taken ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {entry.name}
          </p>
          {entry.dose && (
            <p className="text-xs text-gray-500 mt-0.5">{entry.dose}</p>
          )}
          {entry.notes && (
            <p className="text-xs text-gray-400 mt-1 italic">{entry.notes}</p>
          )}
        </div>
        <button
          onClick={onDelete}
          className="flex-shrink-0 p-1 rounded text-gray-300 hover:text-red-400 hover:bg-red-50 transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}
