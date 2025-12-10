'use client';

import { ConfigurationProvider } from '@/context/ConfigurationContext';
import { Toaster } from "@/components/ui/toaster";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConfigurationProvider>
      {children}
      <Toaster />
    </ConfigurationProvider>
  );
}
