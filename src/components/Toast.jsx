import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function Toast() {
  const { toast } = useMuseum();

  if (!toast) return null;

  const isWarning = toast.type === 'warning';
  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-full bg-theme-card text-theme-ink-strong border border-theme-border shadow-2xl text-sm max-w-md animate-fade-in ring-1 ring-black/5">
      {isWarning ? (
        <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
      ) : isError ? (
        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
      ) : (
        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
      )}
      <span className="leading-snug font-semibold text-theme-ink-strong">{toast.message}</span>
    </div>
  );
}
