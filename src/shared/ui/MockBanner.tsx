import { AlertTriangle } from 'lucide-react';

import { env } from '../lib/env';

export function MockBanner() {
  if (!env.useMock) return null;

  return (
    <div className="w-full bg-brand-orange text-white text-sm flex items-center justify-center gap-2 px-4 py-2">
      <AlertTriangle size={16} />
      <span className="font-semibold">MOCK MODE ENABLED - NOT USING REAL BACKEND</span>
    </div>
  );
}

export default MockBanner;
