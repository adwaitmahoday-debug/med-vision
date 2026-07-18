import { useState, useEffect } from 'react';

/**
 * useLocalStorage — syncs state with localStorage.
 * Useful for persisting scan history, app settings, and session tokens across refreshes.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // localStorage might be unavailable in some environments
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}
