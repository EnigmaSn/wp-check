'use client';

import { useEffect, ReactNode } from 'react';
import { initWpClient } from '@/lib/wp/client';
import { useSettingsStore } from '@/lib/store/settings';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const fetchSettings = useSettingsStore((s) => s.fetchSettings);

  useEffect(() => {
    // Initialize WordPress client with environment config
    const wpUrl = process.env.NEXT_PUBLIC_WP_URL || 'http://localhost/wp';
    initWpClient(wpUrl, {
      restPrefix: 'wp/v2',
    });
  }, []);

  useEffect(() => {
    // Fetch WordPress settings on mount
    fetchSettings().catch(console.error);
  }, [fetchSettings]);

  return children;
}