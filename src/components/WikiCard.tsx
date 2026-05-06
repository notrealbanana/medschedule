import React, { useState } from 'react';
import type { MedTip } from '../data/medicationTips';

interface Props {
  tip: MedTip;
}

export function WikiCard({ tip }: Props) {
  const [open, setOpen] = useState(false);
  const { content } = tip;

  return (
    <div className={`rounded-xl border transition-all duration-200 overflow-hidden ${
      open ? 'border-primary shadow-sm' : 'border-gray-200 hover:border-green-300'
    }`}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#F1F8E9] transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{tip.emoji}</span>
          <div>
            <p className="font-semibold text-gray-800 text-sm">{tip.name}</p>
            <p className="text-xs text-gray-500 mt-0.5">{tip.shortDescription}</p>
          </div>
        </div>
        <svg
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5 pt-2 bg-[#F1F8E9] border-t border-green-100 fade-in">
          <p className="text-sm text-green-900 leading-relaxed mb-3">
            {content.intro}
          </p>

          {(content.morningReasons || content.eveningReasons) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              {content.morningReasons && (
                <div className="rounded-lg bg-white border border-green-200 p-3">
                  <p className="text-xs font-semibold text-green-700 mb-2">
                    🌅 Утренний приём подходит, если:
                  </p>
                  <ul className="space-y-1">
                    {content.morningReasons.map((r, i) => (
                      <li key={i} className="text-xs text-green-800 flex gap-1.5">
                        <span className="text-green-400 flex-shrink-0">•</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {content.eveningReasons && (
                <div className="rounded-lg bg-white border border-green-200 p-3">
                  <p className="text-xs font-semibold text-green-700 mb-2">
                    🌙 Вечерний приём подходит, если:
                  </p>
                  <ul className="space-y-1">
                    {content.eveningReasons.map((r, i) => (
                      <li key={i} className="text-xs text-green-800 flex gap-1.5">
                        <span className="text-green-400 flex-shrink-0">•</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {content.generalTips && (
            <ul className="space-y-2">
              {content.generalTips.map((t, i) => (
                <li key={i} className="text-sm text-green-800 flex gap-2">
                  <span className="text-primary flex-shrink-0 font-bold">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
