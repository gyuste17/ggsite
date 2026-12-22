import { SiteConfig } from '@/types/site';
import sitesData from '@/data/sites.json';

const sites = sitesData as SiteConfig[];

export function normalizeHost(rawHost: string): string {
  return rawHost
    .split(':')[0]
    .trim()
    .toLowerCase()
    .replace(/^www\./, '');
}

export function getAllSites(): SiteConfig[] {
  return sites;
}

export function getSiteById(id: string): SiteConfig | null {
  return sites.find((site) => site.id.toLowerCase() === id.toLowerCase()) || null;
}

export function getSiteBySubdomain(subdomain: string): SiteConfig | null {
  const normalized = subdomain.trim().toLowerCase();
  return (
    sites.find(
      (site) =>
        site.subdomain.toLowerCase() === normalized ||
        site.id.toLowerCase() === normalized
    ) || null
  );
}

export function getSiteByCustomDomain(rawHost: string): SiteConfig | null {
  const host = normalizeHost(rawHost);
  if (!host) return null;
  return (
    sites.find(
      (site) =>
        site.customDomain && normalizeHost(site.customDomain) === host
    ) || null
  );
}

/**
 * Resuelve un sitio tanto por subdominio/id como por dominio personalizado.
 * Útil cuando el tenant llega reescrito desde src/proxy.ts (Cloudflare for SaaS o subdominio).
 */
export function getSiteByTenantOrDomain(tenantOrDomain: string): SiteConfig | null {
  const decoded = decodeURIComponent(tenantOrDomain).trim().toLowerCase();
  return (
    getSiteBySubdomain(decoded) ||
    getSiteByCustomDomain(decoded) ||
    null
  );
}
