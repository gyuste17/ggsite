'use client';

import React, { useEffect, useState } from 'react';
import { getPlatformRootUrl, isDemoContext } from '@/lib/domain';
import LucideIcon from './LucideIcon';

interface Props {
  siteName: string;
  sectorLabel: string;
}

/**
 * Barra discreta de demostración.
 * Solo se muestra cuando la web se visita desde la plataforma (ruta /site/[tenant] o subdominio).
 * Cuando el cliente tiene su dominio propio (ej: barpaco.es vía Cloudflare for SaaS), no se muestra.
 */
export default function DemoBar({ siteName, sectorLabel }: Props) {
  const [visible, setVisible] = useState(false);
  const [rootUrl, setRootUrl] = useState('/');

  useEffect(() => {
    if (isDemoContext()) {
      setVisible(true);
      setRootUrl(getPlatformRootUrl());
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="bg-slate-950 text-slate-200 border-b border-slate-800/80 relative z-[60]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-3 text-xs">
        <a
          href={rootUrl}
          className="inline-flex items-center gap-1.5 font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap"
        >
          <LucideIcon name="ArrowLeft" size={14} />
          <span>Volver a ggsite</span>
        </a>

        <p className="hidden sm:block text-slate-400 truncate">
          Vista demo · <strong className="text-slate-200 font-medium">{siteName}</strong> ({sectorLabel})
        </p>

        <a
          href={`${rootUrl}#contact`}
          className="inline-flex items-center gap-1 font-semibold bg-white text-slate-950 hover:bg-slate-200 px-3 py-1 rounded-full transition-colors whitespace-nowrap"
        >
          <span>Quiero esta web</span>
          <LucideIcon name="ArrowRight" size={12} />
        </a>
      </div>
    </div>
  );
}
