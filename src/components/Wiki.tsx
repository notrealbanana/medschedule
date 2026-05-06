import React from 'react';
import { WikiTable } from './WikiTable';
import { WikiCard } from './WikiCard';
import { medicationTips } from '../data/medicationTips';

export function Wiki() {
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1">📚 Справочник</h1>
        <p className="text-sm text-gray-500">Рекомендации по приёму витаминов и добавок</p>
      </div>

      {/* Timing table */}
      <section>
        <h2 className="text-base font-bold text-gray-700 mb-3 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary rounded-full inline-block" />
          Время приёма по типу добавки
        </h2>
        <WikiTable />
      </section>

      {/* Medication cards */}
      <section>
        <h2 className="text-base font-bold text-gray-700 mb-3 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary rounded-full inline-block" />
          Препараты и добавки
        </h2>
        <div className="space-y-2">
          {medicationTips.map(tip => (
            <WikiCard key={tip.id} tip={tip} />
          ))}
        </div>
      </section>

      <p className="text-xs text-gray-400 pb-4 text-center">
        ⚠️ Информация носит справочный характер. Проконсультируйтесь с врачом.
      </p>
    </div>
  );
}
