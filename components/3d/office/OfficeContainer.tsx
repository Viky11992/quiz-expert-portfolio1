'use client';

import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

const OfficeScene = dynamic(
  () => import('./OfficeScene').then((mod) => mod.OfficeScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#070a13]">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
          <Loader2 className="w-6 h-6 text-cyan-400 absolute animate-pulse" />
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cyan-400/90 font-bold">
          Rendering 3D Virtual Agency Office...
        </p>
      </div>
    )
  }
);

interface OfficeContainerProps {
  activeStation: string;
  onSelectStation: (stationId: string) => void;
}

export function OfficeContainer(props: OfficeContainerProps) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-auto">
      <OfficeScene {...props} />
    </div>
  );
}
