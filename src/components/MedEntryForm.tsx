import React, { useState } from 'react';
import type { MedEntry, TimeOfDay } from '../hooks/useSchedule';
import { useMedKeyword } from '../hooks/useMedKeyword';
import { SmartTipPanel } from './SmartTipPanel';

interface Props {
  onAdd: (entry: Omit<MedEntry, 'id'>) => void;
  onCancel: () => void;
}

const TIME_OPTIONS: { value: TimeOfDay; label: string; icon: string }[] = [
  { value: 'morning', label: 'Утро', icon: '🌅' },
  { value: 'afternoon', label: 'День', icon: '☀️' },
  { value: 'evening', label: 'Вечер', icon: '🌙' },
  { value: 'anytime', label: 'Любое время', icon: '⏰' },
];

export function MedEntryForm({ onAdd, onCancel }: Props) {
  const [name, setName] = useState('');
  const [time, setTime] = useState<TimeOfDay>('morning');
  const [dose, setDose] = useState('');
  const [notes, setNotes] = useState('');
  const [dismissed, setDismissed] = useState(false);

  const tip = useMedKeyword(name);
  const showTip = tip !== null && !dismissed;

  function handleNameChange(v: string) {
    setName(v);
    setDismissed(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), time, dose: dose.trim(), notes: notes.trim(), taken: false });
  }

  return (
    <form onSubmit={handleSubmit} className="fade-in space-y-3">
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          Название препарата *
        </label>
        <input
          autoFocus
          type="text"
          value={name}
          onChange={e => handleNameChange(e.target.value)}
          placeholder="Например: Омега-3, Витамин D…"
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
        {showTip && (
          <SmartTipPanel tip={tip} onDismiss={() => setDismissed(true)} />
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          Время приёма
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TIME_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setTime(opt.value)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all flex items-center gap-2 ${
                time === opt.value
                  ? 'border-primary bg-primary text-white shadow-sm'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-primary/50 hover:bg-primary-light'
              }`}
            >
              <span>{opt.icon}</span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          Доза
        </label>
        <input
          type="text"
          value={dose}
          onChange={e => setDose(e.target.value)}
          placeholder="500мг, 1 капсула, 2 таблетки…"
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          Заметки (необязательно)
        </label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Дополнительная информация…"
          rows={2}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
        />
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          disabled={!name.trim()}
          className="flex-1 rounded-lg bg-primary py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Добавить
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-lg border border-gray-200 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Отмена
        </button>
      </div>
    </form>
  );
}
