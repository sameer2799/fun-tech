import { useState, useCallback } from 'react';
import { loadState, saveState, clearState, initialState } from '../lib/storage';

export function useStore() {
  const [store, setStore] = useState(loadState);
  const commit = useCallback((next) => { setStore(next); saveState(next); }, []);
  const reset = useCallback(() => { clearState(); setStore(initialState); }, []);
  return { store, commit, reset };
}
