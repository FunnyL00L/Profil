import React from 'react';
import { Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';

interface LoadingScreenProps {
  progress: number;
  statusText?: string;
  onRetry?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress, statusText, onRetry }) => {
  const currentProgress = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/90 backdrop-blur-2xl px-4 py-8 select-none transition-opacity duration-300">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Main Glass Card */}
      <div className="relative w-full max-w-sm bg-[#0d0d12]/90 border border-purple-500/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(168,85,247,0.15)] backdrop-blur-md flex flex-col items-center text-center overflow-hidden">
        
        {/* Top subtle glow line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-cyan-400" />

        {/* Monogram Emblem */}
        <div className="relative mb-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-900/40 to-cyan-950/40 border border-purple-400/40 flex items-center justify-center shadow-lg shadow-purple-500/20 relative">
            <span className="font-mono text-xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-purple-100 to-cyan-200">
              GB
            </span>
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-400 opacity-20 blur-md animate-pulse" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold tracking-tight text-white mb-1 flex items-center gap-1.5 font-mono">
          <span>GEDE BRAMANDA</span>
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
        </h2>
        <p className="text-[11px] text-purple-300/80 font-mono tracking-widest uppercase mb-6">
          MEMUAT DATA PORTOFOLIO
        </p>

        {/* Progress Bar & Percentage */}
        <div className="w-full space-y-3">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-zinc-400 font-semibold uppercase tracking-wider text-[11px]">
              SINKRONISASI
            </span>
            <span className="text-purple-300 font-extrabold text-sm font-mono">
              {currentProgress}%
            </span>
          </div>

          {/* Progress Track */}
          <div className="w-full h-2.5 bg-zinc-900/90 rounded-full p-0.5 border border-purple-500/20 overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-purple-600 via-purple-400 to-cyan-400 rounded-full transition-all duration-150 ease-out relative shadow-[0_0_12px_rgba(168,85,247,0.6)]"
              style={{ width: `${currentProgress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1s_infinite]" />
            </div>
          </div>

          {/* Simple Status Message */}
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-zinc-400 pt-1">
            {currentProgress >= 100 ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <RefreshCw className="w-3 h-3 text-cyan-400 animate-spin" />
            )}
            <span>{statusText || 'Memuat Sistem...'}</span>
          </div>
        </div>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 px-3 py-1 rounded-full bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-[10px] font-mono text-zinc-300 transition-colors"
          >
            Muat Ulang
          </button>
        )}
      </div>
    </div>
  );
};

