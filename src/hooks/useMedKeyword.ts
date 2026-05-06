import { useState, useEffect, useRef } from 'react';
import { findMedTip } from '../data/medicationTips';
import type { MedTip } from '../data/medicationTips';

export function useMedKeyword(input: string): MedTip | null {
  const [tip, setTip] = useState<MedTip | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setTip(findMedTip(input));
    }, 300);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [input]);

  return tip;
}
