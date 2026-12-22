export interface SiteService {
  name: string;
  description: string;
  price?: string;
  imageUrl?: string;
}

export interface SiteFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface SiteStat {
  value: string;
  label: string;
}

export interface SiteTestimonial {
  name: string;
  role?: string;
  quote: string;
}

export interface SiteConfig {
  id: string;
  subdomain: string;
  customDomain?: string; // Dominio propio del cliente (ej: "barpaco.es") vía Cloudflare for SaaS
  name: string;
  tagline?: string;
  sector: 'restaurante' | 'servicios' | 'belleza' | 'general';
  theme: {
    primary: string;     // color hexadecimal (ej: #ea580c)
    secondary: string;   // color hexadecimal (ej: #ffedd5)
    dark: boolean;       // modo oscuro predefinido para esta web
    font?: string;       // nombre de google font (opcional)
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    city: string;
    mapsUrl?: string;
    whatsappMessage?: string;
    schedule?: string;
  };
  logoUrl?: string;
  hero: {
    title: string;
    subtitle: string;
    backgroundImage?: string;
  };
  about: string;
  stats?: SiteStat[];
  services: SiteService[];
  features?: SiteFeature[];
  testimonials?: SiteTestimonial[];
  gallery?: string[];
  social?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}
