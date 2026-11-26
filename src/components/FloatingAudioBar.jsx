import React from 'react';
import { Volume2, Play, Pause, X, Music } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function FloatingAudioBar() {
  const { audioState, toggleAudio, closeAudio, setSelectedArtifact } = useMuseum();

  if (!audioState.artifact) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-lg bg-theme-card/95 backdrop-blur-xl border border-theme-accent/30 rounded-full shadow-2xl px-4 py-2.5 flex items-center justify-between gap-3 animate-fade-in">

      {/* Icon & Thumbnail */}
      <div
        onClick={() => setSelectedArtifact(audioState.artifact)}
        className="flex items-center gap-3 cursor-pointer min-w-0 flex-1"
      >
        <div className="w-10 h-10 rounded-full overflow-hidden border border-theme-accent/40 flex-shrink-0 bg-theme-page">
          <img
            src={audioState.artifact.thumbnailImage || audioState.artifact.images[0]}
            alt={audioState.artifact.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <h5 className="text-xs font-bold text-theme-ink truncate hover:text-theme-accent transition-colors">
            {audioState.artifact.name}
          </h5>
          <div className="text-[11px] text-theme-accent font-medium flex items-center gap-1.5">
            <span>Thuyết minh tự động</span>
            <span>•</span>
            <div className="flex items-end gap-0.5 h-2.5">
              <span className={`w-0.5 bg-theme-accent rounded-full ${audioState.isPlaying ? 'animate-eq-1' : 'h-1'}`} />
              <span className={`w-0.5 bg-theme-accent rounded-full ${audioState.isPlaying ? 'animate-eq-2' : 'h-2'}`} />
              <span className={`w-0.5 bg-theme-accent rounded-full ${audioState.isPlaying ? 'animate-eq-3' : 'h-1'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={toggleAudio}
          className="w-9 h-9 rounded-full bg-theme-accent text-white flex items-center justify-center shadow-md hover:brightness-110 active:scale-95 transition-all"
        >
          {audioState.isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
        </button>

        <button
          onClick={closeAudio}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
