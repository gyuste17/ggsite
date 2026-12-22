/**
 * Utilidades para resolver si la página actual se ve como demo en la plataforma ggsite
 * o desde el dominio propio de un cliente, y para obtener la URL raíz de ggsite.
 */

const PLATFORM_DOMAINS = ['ggsite.es', 'workers.dev', 'pages.dev', 'vercel.app'];

export function getPlatformRootUrl(): string {
  if (typeof window === 'undefined') return '/';

  const { host, protocol, pathname } = window.location;
  const hostname = host.split(':')[0].toLowerCase();

  // Si estamos en ruta /site/[tenant], la matriz está en el mismo origen
  if (pathname.startsWith('/site/')) {
    return `${protocol}//${host}/`;
  }

  // En local con subdominio (ej: barpaco.localhost:3000)
  if (hostname.endsWith('.localhost')) {
    const port = host.includes(':') ? `:${host.split(':')[1]}` : '';
    return `${protocol}//localhost${port}/`;
  }

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return `${protocol}//${host}/`;
  }

  // Subdominio de ggsite.es -> volver a https://ggsite.es
  if (hostname.endsWith('.ggsite.es')) {
    return 'https://ggsite.es/';
  }

  // Subdominio de vercel.app o workers.dev o pages.dev
  const parts = hostname.split('.');
  if (
    (hostname.endsWith('.vercel.app') || hostname.endsWith('.pages.dev')) &&
    parts.length > 3
  ) {
    return `${protocol}//${parts.slice(1).join('.')}/`;
  }
  if (hostname.endsWith('.workers.dev') && parts.length > 4) {
    return `${protocol}//${parts.slice(1).join('.')}/`;
  }

  return 'https://ggsite.es/';
}

export function isDemoContext(): boolean {
  if (typeof window === 'undefined') return true;

  const { host, pathname } = window.location;
  const hostname = host.split(':')[0].toLowerCase();

  if (pathname.startsWith('/site/')) return true;
  if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.localhost')) {
    return true;
  }

  return PLATFORM_DOMAINS.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
  );
}
