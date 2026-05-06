import React, { useState } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
} from 'date-fns';
import { ru } from 'date-fns/locale';
import type { Schedule, MedEntry } from '../hooks/useSchedule';
import { DayPanel } from './DayPanel';

interface Props {
  schedule: Schedule;
  onAdd: (dateISO: string, entry: Omit<MedEntry, 'id'>) => void;
  onUpdate: (dateISO: string, id: string, patch: Partial<MedEntry>) => void;
  onDelete: (dateISO: string, id: string) => void;
}

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export function Calendar({ schedule, onAdd, onUpdate, onDelete }: Props) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  const selectedISO = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : null;
  const selectedEntries = selectedISO ? (schedule[selectedISO] ?? []) : [];

  function prevMonth() { setCurrentMonth(m => subMonths(m, 1)); }
  function nextMonth() { setCurrentMonth(m => addMonths(m, 1)); }

  function getDayInfo(day: Date) {
    const iso = format(day, 'yyyy-MM-dd');
    const entries = schedule[iso] ?? [];
    return {
      total: entries.length,
      taken: entries.filter(e => e.taken).length,
    };
  }

  return (
    <div className="flex flex-col lg:flex-row h-full gap-0">
      {/* Calendar grid */}
      <div className="flex-1 p-4 md:p-6">
        {/* Month nav */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevMonth}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600"
          >
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-800 capitalize">
              {format(currentMonth, 'LLLL yyyy', { locale: ru })}
            </h2>
          </div>
          <button
            onClick={nextMonth}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600"
          >
            <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 mb-2">
          {WEEKDAYS.map(d => (
            <div key={d} className="text-center text-xs font-semibold text-gray-400 py-2">
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map(day => {
            const info = getDayInfo(day);
            const inMonth = isSameMonth(day, currentMonth);
            const selected = selectedDate ? isSameDay(day, selectedDate) : false;
            const today = isToday(day);
            const allTaken = info.total > 0 && info.taken === info.total;
            const someTaken = info.taken > 0 && info.taken < info.total;

            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(selected ? null : day)}
                className={`cal-day relative rounded-xl p-1.5 text-center min-h-[52px] flex flex-col items-center justify-start transition-all ${
                  !inMonth ? 'opacity-30' : ''
                } ${
                  selected
                    ? 'bg-primary shadow-md ring-2 ring-primary/30'
                    : today
                    ? 'bg-primary-light ring-1 ring-primary/40'
                    : 'hover:bg-gray-50'
                }`}
              >
                <span className={`text-sm font-semibold leading-tight ${
                  selected ? 'text-white' : today ? 'text-primary-dark' : 'text-gray-700'
                }`}>
                  {format(day, 'd')}
                </span>

                {info.total > 0 && (
                  <div className="mt-1 flex flex-col items-center gap-0.5 w-full">
                    <div className="flex items-center gap-0.5 justify-center">
                      {Array.from({ length: Math.min(info.total, 3) }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < info.taken
                              ? selected ? 'bg-white' : 'bg-primary'
                              : selected ? 'bg-white/40' : 'bg-gray-300'
                          }`}
                        />
                      ))}
                      {info.total > 3 && (
                        <span className={`text-[9px] font-bold ${selected ? 'text-white' : 'text-gray-400'}`}>
                          +{info.total - 3}
                        </span>
                      )}
                    </div>
                    {allTaken && (
                      <span className={`text-[10px] font-bold ${selected ? 'text-green-200' : 'text-primary'}`}>✓</span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
            принято
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gray-300 inline-block" />
            не принято
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-primary-light border border-primary/40 inline-block" />
            сегодня
          </div>
        </div>
      </div>

      {/* Day panel */}
      {selectedDate && (
        <div className="lg:w-80 xl:w-96 border-t lg:border-t-0 lg:border-l border-gray-100 fade-in">
          <DayPanel
            date={selectedDate}
            entries={selectedEntries}
            onAdd={entry => onAdd(selectedISO!, entry)}
            onUpdate={(id, patch) => onUpdate(selectedISO!, id, patch)}
            onDelete={id => onDelete(selectedISO!, id)}
            onClose={() => setSelectedDate(null)}
          />
        </div>
      )}
    </div>
  );
}
