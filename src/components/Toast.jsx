import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function Toast() {
  const { toast } = useMuseum();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-museum-card/95 backdrop-blur-md border border-museum-gold text-slate-100 shadow-gold text-sm max-w-sm animate-fade-in">
      <CheckCircle2 className="w-5 h-5 text-museum-gold flex-shrink-0" />
      <span className="leading-snug">{toast.message}</span>
    </div>
  );
}
