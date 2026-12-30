'use client';

import { useEffect, type ReactNode } from 'react';
import { AppProvider } from '@/context/AppContext';
import { watchForDelete } from '@/lib/device-data';
import { loadVoices } from '@/lib/tts';

/**
 * Providers wrapper — centralizes all context providers.
 * Add new providers here as needed (auth, theme, etc).
 */
export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    loadVoices();
    return watchForDelete();
  }, []);
  return (
    <AppProvider>
      {children}
    </AppProvider>
  );
}
