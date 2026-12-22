'use client';

import React, { useState } from 'react';
import { SiteConfig } from '@/types/site';
import LucideIcon from './Shared/LucideIcon';
import DemoBar from './Shared/DemoBar';

interface Props {
  config: SiteConfig;
}

export default function ServiceTemplate({ config }: Props) {
  const isDark = config.theme.dark;
  const cleanPhone = config.contact.phone.replace(/[^0-9+]/g, '');
  const waPhone = config.contact.phone.replace(/[^0-9]/g, '');
  const baseWhatsappUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(
    config.contact.whatsappMessage || `Hola, necesito un presupuesto de ${config.name}.`
  )}`;

  const [lead, setLead] = useState({ name: '', phone: '', details: '' });

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola ${config.name}, necesito asistencia o presupuesto:
- Nombre: ${lead.name}
- Teléfono: ${lead.phone}
- Avería / Consulta: ${lead.details}`;
    window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const bg = isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const muted = isDark ? 'text-slate-400' : 'text-slate-600';
  const border = isDark ? 'border-slate-800' : 'border-slate-200';
  const card = isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90';

  return (
    <div className={`min-h-screen w-full overflow-x-hidden ${bg}`}>
      <DemoBar siteName={config.name} sectorLabel="Servicios técnicos" />

      {/* TOPBAR URGENCIAS (sobria y profesional) */}
      <div className="bg-tenant-primary text-white text-center py-2 px-4 text-xs font-semibold flex items-center justify-center gap-2 flex-wrap">
        <LucideIcon name="Clock" size={14} />
        <span>Atención de urgencias 24 horas en {config.contact.city}</span>
        <span className="hidden sm:inline opacity-60">·</span>
        <a href={`tel:${cleanPhone}`} className="underline hover:no-underline font-bold">
          {config.contact.phone}
        </a>
      </div>

      {/* HEADER */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-lg border-b transition-colors ${
          isDark ? 'bg-slate-950/90 border-slate-800' : 'bg-white/95 border-slate-200'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="text-lg sm:text-xl font-black tracking-tight flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
              <LucideIcon name="ShieldCheck" size={19} />
            </span>
            <span className="truncate">{config.name}</span>
          </a>

          <nav className={`hidden md:flex items-center gap-7 text-sm font-medium ${muted}`}>
            <a href="#services" className="hover:text-tenant-primary transition-colors">Servicios</a>
            <a href="#about" className="hover:text-tenant-primary transition-colors">Nosotros</a>
            <a href="#features" className="hover:text-tenant-primary transition-colors">Garantías</a>
            <a href="#contact" className="hover:text-tenant-primary transition-colors">Contacto</a>
          </nav>

          <a
            href={`tel:${cleanPhone}`}
            className="bg-tenant-primary text-white font-semibold px-4 sm:px-5 py-2.5 rounded-xl hover:opacity-90 transition text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap shadow-sm"
          >
            <LucideIcon name="Phone" size={15} />
            <span>Llamar ahora</span>
          </a>
        </div>
      </header>

      {/* HERO SPLIT */}
      <section className="relative py-16 sm:py-24 px-5 sm:px-6 overflow-hidden bg-slate-950">
        {config.hero.backgroundImage && (
          <div className="absolute inset-0 z-0">
            <img
              src={config.hero.backgroundImage}
              alt={config.name}
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />
          </div>
        )}

        <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-white">
            <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-sky-200 px-3 py-1 rounded-full text-xs font-semibold mb-6">
              <LucideIcon name="ShieldCheck" size={14} />
              {config.tagline || `Técnicos autorizados en ${config.contact.city}`}
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight leading-[1.1] mb-5">
              {config.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
              {config.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${cleanPhone}`}
                className="bg-tenant-primary hover:opacity-90 text-white font-bold px-7 py-3.5 rounded-xl transition inline-flex items-center justify-center gap-2 text-base shadow-lg"
              >
                <LucideIcon name="Phone" size={19} />
                {config.contact.phone}
              </a>
              <a
                href={baseWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-7 py-3.5 rounded-xl transition inline-flex items-center justify-center gap-2 text-base"
              >
                <LucideIcon name="MessageCircle" size={19} />
                Presupuesto por WhatsApp
              </a>
            </div>
          </div>

          {/* Tarjeta resumen de confianza */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-7 shadow-2xl border border-slate-200">
              <p className="text-xs font-bold uppercase tracking-wider text-tenant-primary mb-2">
                Respuesta rápida
              </p>
              <h2 className="text-xl font-extrabold mb-4">¿Tienes una avería ahora?</h2>
              <div className="space-y-3 text-sm text-slate-600 mb-6">
                <p className="flex items-center gap-2.5">
                  <LucideIcon name="CheckCircle2" size={17} className="text-tenant-primary flex-shrink-0" />
                  Presupuesto cerrado antes de empezar
                </p>
                <p className="flex items-center gap-2.5">
                  <LucideIcon name="CheckCircle2" size={17} className="text-tenant-primary flex-shrink-0" />
                  Sin sorpresas ni gastos ocultos
                </p>
                <p className="flex items-center gap-2.5">
                  <LucideIcon name="CheckCircle2" size={17} className="text-tenant-primary flex-shrink-0" />
                  Factura y garantía por escrito
                </p>
              </div>
              {config.stats && config.stats.length > 0 && (
                <div className="grid grid-cols-3 gap-2 pt-5 border-t border-slate-200 text-center">
                  {config.stats.map((s, i) => (
                    <div key={i}>
                      <p className="text-base sm:text-lg font-black text-slate-900">{s.value}</p>
                      <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="services" className="py-20 sm:py-24 px-5 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-tenant-primary">
              Especialidades
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-2">
              Servicios y tarifas orientativas
            </h2>
          </div>
          <p className={`text-sm sm:text-base max-w-sm ${muted}`}>
            Te confirmamos disponibilidad y precio cerrado por teléfono o WhatsApp antes de ir.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {config.services.map((service, i) => (
            <article
              key={i}
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${card}`}
            >
              <div>
                {service.imageUrl && (
                  <div className="h-44 overflow-hidden relative bg-slate-200">
                    <img
                      src={service.imageUrl}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                    {service.price && (
                      <span className="absolute bottom-3 left-3 bg-slate-950/90 text-white font-bold px-3 py-1 rounded-lg text-xs shadow">
                        {service.price}
                      </span>
                    )}
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-bold text-base mb-2">{service.name}</h3>
                  <p className={`text-sm leading-relaxed ${muted}`}>{service.description}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <a
                  href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                    `Hola ${config.name}, quiero consultar presupuesto para: ${service.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center inline-flex items-center justify-center gap-1.5 bg-tenant-primary/10 text-tenant-primary hover:bg-tenant-primary hover:text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                >
                  Consultar
                  <LucideIcon name="ArrowRight" size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GARANTÍAS & SOBRE NOSOTROS */}
      <section
        id="about"
        className={`py-20 sm:py-24 px-5 sm:px-6 border-t border-b ${border} ${
          isDark ? 'bg-slate-900/40' : 'bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-6 order-2 md:order-1">
            {config.gallery && config.gallery[0] && (
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={config.gallery[0]}
                  alt={`Equipo de ${config.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
          <div className="md:col-span-6 order-1 md:order-2">
            <span className="text-xs font-bold uppercase tracking-widest text-tenant-primary">
              Sobre nosotros
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-2 mb-5">
              Trabajo limpio, rápido y garantizado
            </h2>
            <p className={`text-base leading-relaxed mb-7 ${muted}`}>{config.about}</p>

            {config.features && (
              <div id="features" className="space-y-4">
                {config.features.map((feat, i) => (
                  <div key={i} className="flex gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
                      {feat.icon && <LucideIcon name={feat.icon} size={19} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{feat.title}</h4>
                      <p className={`text-sm mt-0.5 ${muted}`}>{feat.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      {config.testimonials && config.testimonials.length > 0 && (
        <section className="py-16 sm:py-20 px-5 sm:px-6 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {config.testimonials.map((t, i) => (
              <blockquote key={i} className={`p-7 rounded-2xl border ${card}`}>
                <div className="flex gap-1 text-amber-500 mb-3">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <LucideIcon key={n} name="Star" size={14} className="fill-amber-500" />
                  ))}
                </div>
                <p className="text-base sm:text-lg font-medium leading-relaxed mb-4">“{t.quote}”</p>
                <footer className={`text-xs font-semibold uppercase tracking-wider ${muted}`}>
                  {t.name}{t.role ? ` · ${t.role}` : ''}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* CONTACTO */}
      <section
        id="contact"
        className={`py-20 sm:py-24 px-5 sm:px-6 border-t ${border} ${
          isDark ? 'bg-slate-900/30' : 'bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-14">
          <div className="md:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-tenant-primary">
              Contacto directo
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-2 mb-8">
              Hablamos ahora mismo
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
                  <LucideIcon name="Phone" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Teléfono</h4>
                  <a href={`tel:${cleanPhone}`} className="text-xl font-black text-tenant-primary hover:underline">
                    {config.contact.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
                  <LucideIcon name="Clock" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Horario</h4>
                  <p className={`text-sm mt-0.5 leading-relaxed ${muted}`}>{config.contact.schedule}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
                  <LucideIcon name="MapPin" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Zona de servicio</h4>
                  <p className={`text-sm mt-0.5 ${muted}`}>{config.contact.address}, {config.contact.city}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className={`p-7 sm:p-8 rounded-2xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <h3 className="text-xl font-bold mb-1">Pide tu presupuesto sin compromiso</h3>
              <p className={`text-sm mb-6 ${muted}`}>Cuéntanos qué necesitas y te contestamos por WhatsApp.</p>
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={lead.name}
                    onChange={(e) => setLead((l) => ({ ...l, name: e.target.value }))}
                    placeholder="Tu nombre"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                      isDark ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  <input
                    type="tel"
                    required
                    value={lead.phone}
                    onChange={(e) => setLead((l) => ({ ...l, phone: e.target.value }))}
                    placeholder="Tu teléfono"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                      isDark ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={lead.details}
                  onChange={(e) => setLead((l) => ({ ...l, details: e.target.value }))}
                  placeholder="Describe brevemente la avería o el trabajo que necesitas..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                    isDark ? 'bg-slate-950 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
                <button
                  type="submit"
                  className="w-full bg-tenant-primary hover:opacity-90 text-white font-bold py-3.5 rounded-xl transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LucideIcon name="MessageCircle" size={18} />
                  Enviar consulta por WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`py-8 border-t px-5 sm:px-6 text-xs sm:text-sm ${border} ${muted}`}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© {new Date().getFullYear()} {config.name}. Todos los derechos reservados.</p>
          <p>{config.contact.city} · {config.contact.phone}</p>
        </div>
      </footer>

      {/* LLAMADA FLOTANTE */}
      <a
        href={`tel:${cleanPhone}`}
        className="fixed bottom-5 right-5 z-40 w-13 h-13 bg-tenant-primary text-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
        title="Llamar ahora"
      >
        <LucideIcon name="Phone" size={23} />
      </a>
    </div>
  );
}
