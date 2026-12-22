import React from 'react';
import { getSiteByTenantOrDomain } from '@/lib/sites';
import { Metadata } from 'next';
import { headers } from 'next/headers';

function getRootDomain(host: string): string {
  const cleanHost = host.split(':')[0].toLowerCase();
  const isLocalhost = cleanHost === 'localhost' || cleanHost === '127.0.0.1' || cleanHost.endsWith('.localhost');
  if (isLocalhost) {
    const port = host.includes(':') ? `:${host.split(':')[1]}` : ':3000';
    return `http://localhost${port}`;
  }
  if (cleanHost.endsWith('.ggsite.es') || cleanHost === 'ggsite.es') {
    return 'https://ggsite.es';
  }
  return `https://${host}`;
}

interface Props {
  children: React.ReactNode;
  params: Promise<{ tenant: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const config = getSiteByTenantOrDomain(resolvedParams.tenant);

  if (!config) {
    return {
      title: 'Sitio no encontrado — ggsite.es',
      description: 'El negocio que buscas no está registrado en nuestra plataforma.',
    };
  }

  return {
    title: `${config.name} | ${config.hero.title}`,
    description: config.hero.subtitle,
  };
}

export default async function TenantLayout({ children, params }: Props) {
  const resolvedParams = await params;
  const config = getSiteByTenantOrDomain(resolvedParams.tenant);

  const headersList = await headers();
  const host = headersList.get('host') || 'localhost:3000';
  const rootDomain = getRootDomain(host);

  if (!config) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <div className="w-14 h-14 bg-rose-500/10 text-rose-400 rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
            !
          </div>
          <h1 className="text-2xl font-black mb-3 tracking-tight font-display">
            Sitio no encontrado
          </h1>
          <p className="text-slate-400 text-sm mb-7 leading-relaxed">
            No encontramos ninguna web configurada para{' '}
            <strong className="text-slate-200">&ldquo;{resolvedParams.tenant}&rdquo;</strong>.
          </p>
          <a
            href={rootDomain}
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-xl transition text-sm"
          >
            Volver a ggsite.es
          </a>
        </div>
      </div>
    );
  }

  const tenantStyles = {
    '--tenant-primary': config.theme.primary,
    '--tenant-secondary': config.theme.secondary,
    fontFamily: config.theme.font ? `'${config.theme.font}', var(--font-inter), sans-serif` : 'inherit',
  } as React.CSSProperties;

  return (
    <div
      style={tenantStyles}
      className={`min-h-screen antialiased ${
        config.theme.dark ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      {children}
    </div>
  );
}
