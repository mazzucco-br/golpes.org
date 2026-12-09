import React from 'react';
import { TrendingUp } from 'lucide-react';

export const EmAltaBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    className={`inline-flex items-center gap-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow ${className}`}
  >
    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
    Em alta
  </span>
);
