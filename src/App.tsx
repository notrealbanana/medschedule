import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import type { Page } from './components/Sidebar';
import { Calendar } from './components/Calendar';
import { Wiki } from './components/Wiki';
import { useSchedule } from './hooks/useSchedule';

function App() {
  const [page, setPage] = useState<Page>('calendar');
  const { schedule, addEntry, updateEntry, deleteEntry } = useSchedule();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activePage={page} onNavigate={setPage} />

      <main className="flex-1 overflow-auto pb-16 md:pb-0">
        {page === 'calendar' && (
          <div className="h-full min-h-screen">
            <div className="px-4 md:px-6 py-4 border-b border-gray-100 bg-white">
              <h1 className="text-xl font-bold text-gray-800">📅 Мои препараты</h1>
              <p className="text-xs text-gray-500 mt-0.5">
                Нажмите на день, чтобы добавить или проверить приём
              </p>
            </div>
            <Calendar
              schedule={schedule}
              onAdd={addEntry}
              onUpdate={updateEntry}
              onDelete={deleteEntry}
            />
          </div>
        )}

        {page === 'wiki' && <Wiki />}
      </main>
    </div>
  );
}

export default App;
