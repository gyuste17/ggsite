import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getSiteByCustomDomain, normalizeHost } from '@/lib/sites';

const PLATFORM_DOMAINS = ['ggsite.es', 'workers.dev', 'pages.dev', 'vercel.app'];

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const rawHost = request.headers.get('host') || '';
  const hostname = normalizeHost(rawHost);
  const pathname = url.pathname;

  // Ignorar archivos estáticos, APIs e internos de Next.js
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // 1) Si el acceso llega por un dominio propio de cliente (Cloudflare for SaaS)
  //    ej: barpaco.es o www.barpaco.es
  const customDomainSite = getSiteByCustomDomain(hostname);
  if (customDomainSite) {
    url.pathname = `/site/${customDomainSite.subdomain.toLowerCase()}${pathname === '/' ? '' : pathname}`;
    const response = NextResponse.rewrite(url);
    response.headers.set('x-ggsite-mode', 'custom-domain');
    return response;
  }

  // 2) Detectar subdominio en entorno local o en dominios de la plataforma
  let subdomain = '';

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    subdomain = '';
  } else if (hostname.endsWith('.localhost')) {
    subdomain = hostname.replace('.localhost', '').split('.')[0];
  } else {
    const parts = hostname.split('.');
    const isVercelOrPages =
      hostname.endsWith('.vercel.app') || hostname.endsWith('.pages.dev');
    const isWorkersDev = hostname.endsWith('.workers.dev');

    if (isWorkersDev) {
      // <worker>.<account>.workers.dev (4 partes) = matriz
      // <tenant>.<worker>.<account>.workers.dev (5 partes) = tenant
      if (parts.length > 4) subdomain = parts[0];
    } else if (isVercelOrPages) {
      // <project>.vercel.app (3 partes) = matriz
      // <tenant>.<project>.vercel.app (4 partes) = tenant
      if (parts.length > 3) subdomain = parts[0];
    } else if (
      PLATFORM_DOMAINS.some((d) => hostname.endsWith(`.${d}`)) &&
      parts.length > 2
    ) {
      // <tenant>.ggsite.es = tenant
      subdomain = parts[0];
    }
  }

  if (subdomain && subdomain !== 'www') {
    url.pathname = `/site/${subdomain.toLowerCase()}${pathname === '/' ? '' : pathname}`;
    const response = NextResponse.rewrite(url);
    response.headers.set('x-ggsite-mode', 'subdomain-demo');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
