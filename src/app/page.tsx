'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Globe,
  Moon,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import sitesData from '@/data/sites.json';
import { SiteConfig } from '@/types/site';
import MorphingHero, { HERO_SLIDES } from '@/components/MorphingHero';

const sites = sitesData as SiteConfig[];

const SECTOR_META: Record<
  SiteConfig['sector'],
  { label: string; summary: string; urlPreview: string; accent: string }
> = {
  restaurante: {
    label: 'Hostelería',
    summary:
      'Carta visual con precios, reservas directas por WhatsApp, galería de ambiente y mapa de ubicación.',
    urlPreview: 'barpaco.es',
    accent: 'text-orange-700 bg-orange-50 border-orange-200',
  },
  servicios: {
    label: 'Servicios y oficios',
    summary:
      'Enfoque en llamada inmediata y urgencias 24h, tarifas claras, garantías y formulario de avería.',
    urlPreview: 'fontaneriagomez.es',
    accent: 'text-sky-700 bg-sky-50 border-sky-200',
  },
  belleza: {
    label: 'Belleza y estética',
    summary:
      'Estética editorial serena, carta de tratamientos con precios limpios, galería vertical y cita rápida.',
    urlPreview: 'anaestilistas.es',
    accent: 'text-pink-700 bg-pink-50 border-pink-200',
  },
  general: {
    label: 'Comercio local',
    summary: 'Diseño adaptable pensado para convertir visitas locales en llamadas o mensajes.',
    urlPreview: 'tunegocio.es',
    accent: 'text-indigo-700 bg-indigo-50 border-indigo-200',
  },
};

export default function MotherPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [isOverHero, setIsOverHero] = useState(true);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    phone: '',
    sector: 'restaurante',
    insuranceCheck: 'si',
    message: '',
  });

  useEffect(() => {
    const onScroll = () => setIsOverHero(window.scrollY < 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeSlide = HERO_SLIDES[heroIndex];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappText = `Hola ggsite! Estoy interesado en la digitalización a coste cero.
- Negocio: ${formData.businessName}
- Propietario: ${formData.ownerName}
- Teléfono: ${formData.phone}
- Sector: ${formData.sector}
- ¿Desea estudio de seguros gratis?: ${formData.insuranceCheck === 'si' ? 'Sí' : 'No'}
- Mensaje: ${formData.message}`;

    const whatsappUrl = `https://wa.me/34600123456?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappUrl, '_blank');
    setFormSubmitted(true);
  };

  const surface = darkMode ? 'bg-[#090d16] text-slate-100' : 'bg-[#f8fafc] text-slate-900';
  const muted = darkMode ? 'text-slate-400' : 'text-slate-600';
  const card = darkMode
    ? 'bg-[#0f1623] border-slate-800/90'
    : 'bg-white border-slate-200/90 shadow-sm shadow-slate-200/50';
  const divider = darkMode ? 'border-slate-800/80' : 'border-slate-200/90';

  return (
    <div className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${surface}`}>
      {/* Fondo sutil editorial con cuadrícula muy fina */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.35]"
        style={{
          backgroundImage: darkMode
            ? 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.14) 1px, transparent 0)'
            : 'radial-gradient(circle at 1px 1px, rgba(15,23,42,0.06) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* HEADER (sincronizado con el Hero arriba, y con claro/oscuro al hacer scroll) */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-700"
        style={
          isOverHero
            ? {
                backgroundColor: `rgba(${activeSlide.bgRgb}, 0.88)`,
                borderColor: activeSlide.isDark
                  ? 'rgba(255, 255, 255, 0.08)'
                  : 'rgba(15, 23, 42, 0.08)',
              }
            : {
                backgroundColor: darkMode
                  ? 'rgba(9, 13, 22, 0.88)'
                  : 'rgba(248, 250, 252, 0.88)',
                borderColor: darkMode
                  ? 'rgba(30, 41, 59, 0.8)'
                  : 'rgba(226, 232, 240, 0.9)',
              }
        }
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#"
            className="text-xl font-black tracking-tight flex items-center gap-0.5 font-display transition-colors duration-500"
          >
            <span
              style={{
                color: isOverHero
                  ? activeSlide.ink
                  : darkMode
                  ? '#ffffff'
                  : '#020617',
              }}
            >
              ggsite
            </span>
            <span
              style={{
                color: isOverHero ? activeSlide.accent : '#4f46e5',
              }}
            >
              .es
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-8 text-sm font-medium transition-colors duration-500"
            style={{
              color: isOverHero
                ? activeSlide.mutedInk
                : darkMode
                ? '#94a3b8'
                : '#475569',
            }}
          >
            <a href="#templates" className="hover:opacity-100 opacity-85 transition-opacity">
              Plantillas
            </a>
            <a href="#how-it-works" className="hover:opacity-100 opacity-85 transition-opacity">
              Cómo funciona
            </a>
            <a href="#benefits" className="hover:opacity-100 opacity-85 transition-opacity">
              Qué incluye
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="p-2 rounded-lg border transition-colors cursor-pointer"
              style={
                isOverHero
                  ? {
                      borderColor: activeSlide.isDark
                        ? 'rgba(255,255,255,0.18)'
                        : 'rgba(15,23,42,0.16)',
                      backgroundColor: activeSlide.isDark
                        ? 'rgba(255,255,255,0.06)'
                        : 'rgba(255,255,255,0.7)',
                      color: activeSlide.ink,
                    }
                  : {
                      borderColor: darkMode ? '#334155' : '#e2e8f0',
                      backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                      color: darkMode ? '#fbbf24' : '#334155',
                    }
              }
              aria-label="Cambiar entre modo claro y oscuro"
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 transition-all duration-500 hover:brightness-110"
              style={
                isOverHero
                  ? {
                      backgroundColor: activeSlide.accent,
                      color: activeSlide.accentInk,
                      borderRadius: activeSlide.buttonRadius,
                    }
                  : {
                      backgroundColor: darkMode ? '#ffffff' : '#020617',
                      color: darkMode ? '#020617' : '#ffffff',
                      borderRadius: '8px',
                    }
              }
            >
              <span>Empezar</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </header>

      {/* HERO DINÁMICO (imagen derecha con degradado + cambio completo de estilo cada 3,2s) */}
      <MorphingHero activeIndex={heroIndex} onSelectIndex={setHeroIndex} />

      {/* FRANJA DE CONFIANZA */}
      <div className={`relative z-10 border-b ${divider} ${darkMode ? 'bg-[#090d16]' : 'bg-white'}`}>
        <div className={`max-w-6xl mx-auto px-5 sm:px-6 py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm font-medium ${muted}`}>
          <span className="inline-flex items-center gap-1.5">
            <Globe size={15} className="text-indigo-600" />
            Dominio propio incluido
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Smartphone size={15} className="text-indigo-600" />
            Optimizada para móvil
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Zap size={15} className="text-indigo-600" />
            Red global Cloudflare
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-indigo-600" />
            Sin cuotas mensuales
          </span>
        </div>
      </div>

      {/* SHOWCASE DE PLANTILLAS (Protagonista) */}
      <section id="templates" className={`relative z-10 py-20 sm:py-24 border-t ${divider}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Demostraciones interactivas
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight font-display mt-2">
                Explora nuestras plantillas
              </h2>
            </div>
            <p className={`text-sm sm:text-base max-w-md ${muted}`}>
              Cada diseño se personaliza con tu logo, colores, fotos reales, precios y botón directo a tu WhatsApp o teléfono.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {sites.map((site) => {
              const meta = SECTOR_META[site.sector] || SECTOR_META.general;
              return (
                <article
                  key={site.id}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${card}`}
                >
                  <div>
                    {/* Marco tipo navegador */}
                    <div className={`border-b ${divider}`}>
                      <div
                        className={`px-3.5 py-2.5 flex items-center justify-between gap-2 ${
                          darkMode ? 'bg-slate-900' : 'bg-slate-100/90'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span
                          className={`text-[11px] font-mono px-2.5 py-0.5 rounded-md truncate max-w-[160px] ${
                            darkMode ? 'bg-slate-800 text-slate-300' : 'bg-white text-slate-500 border border-slate-200/80'
                          }`}
                        >
                          {meta.urlPreview}
                        </span>
                        <span
                          className="w-3 h-3 rounded-full ring-2 ring-white/60 flex-shrink-0"
                          style={{ backgroundColor: site.theme.primary }}
                          title={`Color principal: ${site.theme.primary}`}
                        />
                      </div>

                      {/* Vista previa real con la foto del negocio */}
                      <div className="relative h-48 overflow-hidden bg-slate-900">
                        {site.hero.backgroundImage && (
                          <img
                            src={site.hero.backgroundImage}
                            alt={`Vista previa de ${site.name}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                        <div className="absolute bottom-3.5 left-4 right-4 text-white">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                            {site.tagline || meta.label}
                          </p>
                          <p className="text-lg font-extrabold leading-tight font-display">
                            {site.name}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                            darkMode
                              ? 'bg-slate-800 border-slate-700 text-slate-200'
                              : meta.accent
                          }`}
                        >
                          {meta.label}
                        </span>
                        <span className={`text-xs font-medium ${muted}`}>
                          {site.contact.city}
                        </span>
                      </div>
                      <p className={`text-sm leading-relaxed ${muted}`}>
                        {meta.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <a
                      href={`/site/${site.subdomain}`}
                      className={`w-full inline-flex items-center justify-center gap-2 font-semibold py-3 rounded-xl text-sm border transition-colors ${
                        darkMode
                          ? 'bg-slate-900 border-slate-700 text-white hover:bg-indigo-600 hover:border-indigo-600'
                          : 'bg-slate-50 border-slate-200 text-slate-900 hover:bg-slate-950 hover:text-white hover:border-slate-950'
                      }`}
                    >
                      <span>Abrir demo en vivo</span>
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIAGRAMA SENCILLO EN 3 PASOS */}
      <section
        id="how-it-works"
        className={`relative z-10 py-20 sm:py-24 border-t ${divider} ${
          darkMode ? 'bg-slate-950/50' : 'bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Proceso sencillo
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight font-display mt-2">
              Cómo estrenas tu web sin pagar
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {[
              {
                step: '01',
                icon: Sparkles,
                title: 'Eliges una plantilla',
                text: 'Exploras las demos y nos indicas cuál encaja mejor con tu negocio y estilo.',
              },
              {
                step: '02',
                icon: FileText,
                title: 'Revisamos tus seguros',
                text: 'Estudiamos tus pólizas actuales sin compromiso. Si mejoramos condiciones, pasamos a ser tu mediador.',
              },
              {
                step: '03',
                icon: CheckCircle2,
                title: 'Publicamos tu web',
                text: 'Cargamos tus fotos, carta o servicios y la activamos bajo tu propio dominio a coste cero.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className={`rounded-2xl border p-7 flex flex-col justify-between ${
                    darkMode ? 'bg-[#0f1623] border-slate-800' : 'bg-[#f8fafc] border-slate-200/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                          darkMode ? 'bg-indigo-500/15 text-indigo-300' : 'bg-indigo-50 text-indigo-600'
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <span className={`text-sm font-mono font-bold ${darkMode ? 'text-slate-600' : 'text-slate-300'}`}>
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold font-display mb-2">{item.title}</h3>
                    <p className={`text-sm leading-relaxed ${muted}`}>{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUÉ INCLUYE */}
      <section id="benefits" className={`relative z-10 py-20 sm:py-24 border-t ${divider}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Todo resuelto
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight font-display mt-2 mb-5">
                Tú te dedicas a tu negocio, nosotros a tu web
              </h2>
              <p className={`text-base leading-relaxed mb-8 ${muted}`}>
                Sin presupuestos inflados ni mantenimiento técnico. Te entregamos una página rápida, profesional y pensada para que te llamen o te escriban por WhatsApp.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: 'Sin cuota de alta ni mensualidad',
                    desc: 'El desarrollo y el mantenimiento se cubren con la mediación de tus seguros actuales.',
                  },
                  {
                    title: 'Alojamiento profesional en Cloudflare',
                    desc: 'Velocidad global, certificado SSL automático y soporte para tu propio dominio .es o .com.',
                  },
                  {
                    title: 'Cambios básicos y puesta a punto',
                    desc: 'Configuramos horarios, teléfono, carta o tarifas y el enlace directo a Google Maps y WhatsApp.',
                  },
                ].map((b) => (
                  <div key={b.title} className="flex gap-3.5">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-indigo-600/10 text-indigo-600 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 size={15} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm sm:text-base">{b.title}</h4>
                      <p className={`text-sm mt-0.5 leading-relaxed ${muted}`}>{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`lg:col-span-6 rounded-3xl border p-7 sm:p-9 ${card}`}>
              <h3 className="text-xl font-bold font-display mb-2">
                Resumen del acuerdo
              </h3>
              <p className={`text-sm mb-6 ${muted}`}>
                Transparente y sin letra pequeña.
              </p>

              <div className="space-y-3 text-sm">
                {[
                  { label: 'Diseño y personalización web', value: '0 €' },
                  { label: 'Alojamiento en Cloudflare + SSL', value: '0 €' },
                  { label: 'Dominio propio conectado', value: 'Incluido' },
                  { label: 'Revisión de tus seguros actuales', value: 'Sin compromiso' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between gap-4 py-3 border-b last:border-b-0 ${divider}`}
                  >
                    <span className={muted}>{row.label}</span>
                    <span className="font-bold text-indigo-600 whitespace-nowrap">{row.value}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className={`mt-7 w-full inline-flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl transition-colors text-sm ${
                  darkMode
                    ? 'bg-white text-slate-950 hover:bg-slate-200'
                    : 'bg-slate-950 text-white hover:bg-slate-800'
                }`}
              >
                Solicitar revisión sin compromiso
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section
        id="contact"
        className={`relative z-10 py-20 sm:py-24 border-t ${divider} ${
          darkMode ? 'bg-slate-950/50' : 'bg-white'
        }`}
      >
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Contacto
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight font-display mt-2">
              Cuéntanos sobre tu negocio
            </h2>
            <p className={`mt-3 text-sm sm:text-base ${muted}`}>
              Déjanos los datos básicos y abrimos una conversación directa por WhatsApp.
            </p>
          </div>

          {formSubmitted ? (
            <div
              className={`border p-8 rounded-2xl text-center ${
                darkMode
                  ? 'bg-emerald-950/30 border-emerald-500/30'
                  : 'bg-emerald-50 border-emerald-200'
              }`}
            >
              <div className="w-14 h-14 bg-emerald-500/15 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-xl font-bold font-display mb-2">Solicitud lista para enviar</h3>
              <p className={`mb-6 max-w-md mx-auto text-sm ${muted}`}>
                Hemos abierto WhatsApp con tus datos pre-rellenados. Te responderemos lo antes posible.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="text-xs text-indigo-600 font-bold uppercase tracking-wider hover:underline cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={`p-6 sm:p-8 rounded-2xl border grid md:grid-cols-2 gap-5 ${card}`}>
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${muted}`}>
                  Nombre del negocio
                </label>
                <input
                  type="text"
                  name="businessName"
                  required
                  value={formData.businessName}
                  onChange={handleInputChange}
                  placeholder="Ej: Cafetería Avenida"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition ${
                    darkMode
                      ? 'bg-[#090d16] border-slate-700 text-white placeholder-slate-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${muted}`}>
                  Tu nombre
                </label>
                <input
                  type="text"
                  name="ownerName"
                  required
                  value={formData.ownerName}
                  onChange={handleInputChange}
                  placeholder="Ej: Manuel García"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition ${
                    darkMode
                      ? 'bg-[#090d16] border-slate-700 text-white placeholder-slate-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${muted}`}>
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+34 600 000 000"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition ${
                    darkMode
                      ? 'bg-[#090d16] border-slate-700 text-white placeholder-slate-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${muted}`}>
                  Sector
                </label>
                <select
                  name="sector"
                  value={formData.sector}
                  onChange={handleInputChange}
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition ${
                    darkMode
                      ? 'bg-[#090d16] border-slate-700 text-slate-100'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="restaurante">Restauración (bar, café, restaurante)</option>
                  <option value="servicios">Servicios y oficios</option>
                  <option value="belleza">Belleza y estética</option>
                  <option value="general">Otro comercio local</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${muted}`}>
                  Revisión gratuita de seguros
                </label>
                <select
                  name="insuranceCheck"
                  value={formData.insuranceCheck}
                  onChange={handleInputChange}
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition ${
                    darkMode
                      ? 'bg-[#090d16] border-slate-700 text-slate-100'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="si">Sí, quiero la revisión sin compromiso para la web gratis</option>
                  <option value="no">Solo quiero información sobre las plantillas</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${muted}`}>
                  Comentarios
                </label>
                <textarea
                  name="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Cuéntanos qué plantilla te gusta o qué necesitas destacar en tu web..."
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition ${
                    darkMode
                      ? 'bg-[#090d16] border-slate-700 text-white placeholder-slate-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="md:col-span-2 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-lg shadow-indigo-600/20 inline-flex items-center justify-center gap-2 cursor-pointer text-base"
              >
                <Send size={17} />
                Enviar por WhatsApp
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`relative z-10 py-10 border-t ${divider} ${muted}`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm">
          <p className="font-bold font-display">
            <span className={darkMode ? 'text-white' : 'text-slate-950'}>ggsite</span>
            <span className="text-indigo-600">.es</span>
          </p>
          <p>© {new Date().getFullYear()} ggsite.es · Digitalización de negocios locales</p>
        </div>
      </footer>
    </div>
  );
}
