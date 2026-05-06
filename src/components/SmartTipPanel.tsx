import React from 'react';
import type { MedTip } from '../data/medicationTips';

interface Props {
  tip: MedTip;
  onDismiss: () => void;
}

export function SmartTipPanel({ tip, onDismiss }: Props) {
  const { content } = tip;

  return (
    <div className="tip-enter mt-3 rounded-xl border border-green-200 bg-[#F1F8E9] p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{tip.emoji}</span>
          <span className="text-sm font-semibold text-green-800">
            💡 {tip.name}
          </span>
        </div>
        <button
          onClick={onDismiss}
          className="flex-shrink-0 rounded-full p-1 text-green-600 hover:bg-green-200 hover:text-green-800 transition-colors"
          aria-label="Закрыть"
        >
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      <p className="mt-2 text-sm text-green-900 leading-relaxed">
        {content.intro}
      </p>

      {(content.morningReasons || content.eveningReasons) && (
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {content.morningReasons && (
            <div className="rounded-lg bg-white border border-green-200 p-3">
              <p className="text-xs font-semibold text-green-700 mb-2">
                🌅 Выбирайте утренний приём, если:
              </p>
              <ul className="space-y-1">
                {content.morningReasons.map((r, i) => (
                  <li key={i} className="text-xs text-green-800 flex gap-1.5">
                    <span className="text-green-500 flex-shrink-0">•</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {content.eveningReasons && (
            <div className="rounded-lg bg-white border border-green-200 p-3">
              <p className="text-xs font-semibold text-green-700 mb-2">
                🌙 Выбирайте вечерний приём, если:
              </p>
              <ul className="space-y-1">
                {content.eveningReasons.map((r, i) => (
                  <li key={i} className="text-xs text-green-800 flex gap-1.5">
                    <span className="text-green-500 flex-shrink-0">•</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {content.generalTips && (
        <ul className="mt-3 space-y-1.5">
          {content.generalTips.map((t, i) => (
            <li key={i} className="text-xs text-green-800 flex gap-2">
              <span className="text-green-500 flex-shrink-0 mt-0.5">✓</span>
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
