import { useEffect, useState } from 'react';
import { companyInfo } from '../data/companyData';

/**
 * Brief, accessible corporate preloader that fades out once initial frame renders.
 */
export default function Preloader() {
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fading'), 450);
    const doneTimer = setTimeout(() => setPhase('done'), 900);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 transition-opacity duration-500 ${phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
    >
      <div className="flex items-center gap-3.5 mb-5">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-600/30 border-2 border-white/80 animate-pulse">
          <span className="text-white font-extrabold text-sm tracking-tighter">RS</span>
        </div>
        <div>
          <span className="text-xl font-bold tracking-tight text-white block leading-tight">
            {companyInfo.name}
          </span>
          <span className="text-xs text-orange-300 font-medium">
            {companyInfo.arabicName} • {companyInfo.tagline}
          </span>
        </div>
      </div>
      <div className="w-44 h-1 rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full animate-[progressFill_0.5s_ease-out_forwards] origin-left" />
      </div>
    </div>
  );
}
