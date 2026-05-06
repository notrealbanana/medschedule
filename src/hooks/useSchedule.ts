import { useState, useCallback } from 'react';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'anytime';

export interface MedEntry {
  id: string;
  name: string;
  time: TimeOfDay;
  dose: string;
  notes: string;
  taken: boolean;
}

export type Schedule = Record<string, MedEntry[]>;

const STORAGE_KEY = 'medschedule_v1';

function load(): Schedule {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function save(schedule: Schedule) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule));
  } catch {
    // storage full or unavailable
  }
}

export function useSchedule() {
  const [schedule, setSchedule] = useState<Schedule>(load);

  const update = useCallback((updater: (s: Schedule) => Schedule) => {
    setSchedule(prev => {
      const next = updater(prev);
      save(next);
      return next;
    });
  }, []);

  const addEntry = useCallback((dateISO: string, entry: Omit<MedEntry, 'id'>) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
    update(s => ({
      ...s,
      [dateISO]: [...(s[dateISO] ?? []), { ...entry, id }],
    }));
  }, [update]);

  const updateEntry = useCallback((dateISO: string, id: string, patch: Partial<MedEntry>) => {
    update(s => ({
      ...s,
      [dateISO]: (s[dateISO] ?? []).map(e => e.id === id ? { ...e, ...patch } : e),
    }));
  }, [update]);

  const deleteEntry = useCallback((dateISO: string, id: string) => {
    update(s => ({
      ...s,
      [dateISO]: (s[dateISO] ?? []).filter(e => e.id !== id),
    }));
  }, [update]);

  const getEntries = useCallback((dateISO: string): MedEntry[] => {
    return schedule[dateISO] ?? [];
  }, [schedule]);

  return { schedule, addEntry, updateEntry, deleteEntry, getEntries };
}
