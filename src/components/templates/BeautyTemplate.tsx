'use client';

import React, { useState } from 'react';
import { SiteConfig } from '@/types/site';
import LucideIcon from './Shared/LucideIcon';
import DemoBar from './Shared/DemoBar';

interface Props {
  config: SiteConfig;
}

export default function BeautyTemplate({ config }: Props) {
  const isDark = config.theme.dark;
  const waPhone = config.contact.phone.replace(/[^0-9]/g, '');
  const baseWhatsappUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(
    config.contact.whatsappMessage || `Hola ${config.name}, me gustaría reservar una cita.`
  )}`;

  const [booking, setBooking] = useState({ name: '', service: '', datetime: '' });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola ${config.name}, me gustaría pedir cita:
- Nombre: ${booking.name}
- Servicio: ${booking.service || 'Por asesorar'}
- Preferencia: ${booking.datetime || 'Por confirmar'}`;
    window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const bg = isDark ? 'bg-[#120d10] text-stone-100' : 'bg-[#fcf8f6] text-stone-900';
  const muted = isDark ? 'text-stone-400' : 'text-stone-600';
  const border = isDark ? 'border-stone-800' : 'border-stone-200/90';

  return (
    <div className={`min-h-screen w-full overflow-x-hidden ${bg}`}>
      <DemoBar siteName={config.name} sectorLabel="Belleza y estética" />

      {/* HEADER */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-lg border-b transition-colors ${
          isDark ? 'bg-[#120d10]/90 border-stone-800/80' : 'bg-[#fcf8f6]/90 border-stone-200/70'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="text-2xl font-serif italic font-bold tracking-tight text-tenant-primary truncate">
            {config.name}
          </a>

          <nav className={`hidden md:flex items-center gap-8 text-sm font-medium ${muted}`}>
            <a href="#prices" className="hover:text-tenant-primary transition-colors">Tarifas</a>
            <a href="#about" className="hover:text-tenant-primary transition-colors">El salón</a>
            <a href="#gallery" className="hover:text-tenant-primary transition-colors">Resultados</a>
            <a href="#contact" className="hover:text-tenant-primary transition-colors">Cita</a>
          </nav>

          <a
            href={baseWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-tenant-primary text-white font-semibold px-4 sm:px-5 py-2.5 rounded-full hover:opacity-90 transition text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap shadow-sm"
          >
            <LucideIcon name="Calendar" size={15} />
            <span>Pedir cita</span>
          </a>
        </div>
      </header>

      {/* HERO EDITORIAL DIVIDIDO */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pt-12 sm:pt-20 pb-16 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-tenant-primary mb-5">
              {config.tagline || `Salón de belleza · ${config.contact.city}`}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-[1.08] mb-6">
              {config.hero.title}
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed max-w-lg mb-8 ${muted}`}>
              {config.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={baseWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-tenant-primary hover:opacity-90 text-white font-semibold px-7 py-3.5 rounded-full transition inline-flex items-center justify-center gap-2 text-sm sm:text-base shadow-md"
              >
                Reservar por WhatsApp
                <LucideIcon name="MessageSquare" size={17} />
              </a>
              <a
                href="#prices"
                className={`border font-semibold px-7 py-3.5 rounded-full transition inline-flex items-center justify-center gap-2 text-sm sm:text-base ${
                  isDark ? 'border-stone-700 text-stone-100 hover:bg-stone-900' : 'border-stone-300 text-stone-800 hover:bg-white'
                }`}
              >
                Ver tarifas
              </a>
            </div>

            {config.stats && config.stats.length > 0 && (
              <div className={`mt-10 pt-8 border-t ${border} grid grid-cols-3 gap-4`}>
                {config.stats.map((s, i) => (
                  <div key={i}>
                    <p className="text-xl sm:text-2xl font-serif font-bold">{s.value}</p>
                    <p className={`text-[11px] sm:text-xs mt-0.5 ${muted}`}>{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            {config.hero.backgroundImage && (
              <div className="relative aspect-[4/5] max-h-[560px] w-full rounded-[2rem] overflow-hidden shadow-2xl">
                <img
                  src={config.hero.backgroundImage}
                  alt={config.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CARTA DE SERVICIOS ESTILO EDITORIAL (hairlines limpias) */}
      <section
        id="prices"
        className={`py-20 sm:py-24 px-5 sm:px-6 border-t border-b ${border} ${
          isDark ? 'bg-stone-950/50' : 'bg-white'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-tenant-primary">
              Nuestras tarifas
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold mt-2">
              Servicios y rituales
            </h2>
          </div>

          <div className={`divide-y ${isDark ? 'divide-stone-800' : 'divide-stone-200'}`}>
            {config.services.map((service, i) => (
              <div key={i} className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4 max-w-xl">
                  {service.imageUrl && (
                    <img
                      src={service.imageUrl}
                      alt={service.name}
                      className="w-16 h-16 rounded-xl object-cover flex-shrink-0 hidden sm:block"
                    />
                  )}
                  <div>
                    <h3 className="font-serif font-bold text-xl">{service.name}</h3>
                    <p className={`text-sm mt-1 leading-relaxed ${muted}`}>{service.description}</p>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 flex-shrink-0">
                  {service.price && (
                    <span className="font-serif font-bold text-xl text-tenant-primary whitespace-nowrap">
                      {service.price}
                    </span>
                  )}
                  <a
                    href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                      `Hola ${config.name}, me gustaría reservar cita para: ${service.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold underline underline-offset-4 hover:text-tenant-primary transition-colors"
                  >
                    Reservar
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EL SALÓN */}
      <section id="about" className="py-20 sm:py-24 px-5 sm:px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-5">
            {config.gallery && config.gallery[0] && (
              <div className="aspect-[3/4] rounded-[2rem] overflow-hidden shadow-xl">
                <img
                  src={config.gallery[0]}
                  alt={`Detalle de ${config.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
          <div className="md:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-tenant-primary">
              El salón
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mt-2 mb-5">
              Un espacio pensado para cuidarte
            </h2>
            <p className={`text-base sm:text-lg leading-relaxed mb-8 ${muted}`}>{config.about}</p>

            {config.features && (
              <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-stone-200/80">
                {config.features.map((feat, i) => (
                  <div key={i}>
                    <div className="w-10 h-10 rounded-full bg-tenant-primary/10 text-tenant-primary flex items-center justify-center mb-3">
                      {feat.icon && <LucideIcon name={feat.icon} size={18} />}
                    </div>
                    <h4 className="font-serif font-bold text-base mb-1">{feat.title}</h4>
                    <p className={`text-xs leading-relaxed ${muted}`}>{feat.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* GALERÍA & TESTIMONIOS */}
      {config.gallery && config.gallery.length > 1 && (
        <section
          id="gallery"
          className={`py-20 sm:py-24 px-5 sm:px-6 border-t ${border} ${
            isDark ? 'bg-stone-950/40' : 'bg-white'
          }`}
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-tenant-primary">
                Inspiración
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mt-2">
                Nuestros resultados
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
              {config.gallery.map((img, i) => (
                <div key={i} className="aspect-[3/4] rounded-[1.5rem] overflow-hidden group shadow-sm">
                  <img
                    src={img}
                    alt={`Trabajo ${i + 1} en ${config.name}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {config.testimonials && config.testimonials.length > 0 && (
              <div className="grid md:grid-cols-2 gap-6">
                {config.testimonials.map((t, i) => (
                  <blockquote key={i} className={`p-7 rounded-2xl border ${isDark ? 'bg-stone-900 border-stone-800' : 'bg-[#fcf8f6] border-stone-200/80'}`}>
                    <p className="font-serif italic text-lg leading-relaxed mb-4">“{t.quote}”</p>
                    <footer className={`text-xs font-semibold uppercase tracking-wider ${muted}`}>
                      {t.name}{t.role ? ` · ${t.role}` : ''}
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CONTACTO & CITA */}
      <section id="contact" className={`py-20 sm:py-24 px-5 sm:px-6 border-t ${border}`}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-14">
          <div className="md:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-tenant-primary">
              Agenda
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mt-2 mb-8">
              ¿Reservamos tu momento?
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-full bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
                  <LucideIcon name="MapPin" size={19} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Dirección</h4>
                  <p className={`text-sm mt-0.5 ${muted}`}>{config.contact.address}, {config.contact.city}</p>
                  {config.contact.mapsUrl && (
                    <a
                      href={config.contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-tenant-primary hover:underline font-semibold mt-1 inline-block"
                    >
                      Ver en Google Maps
                    </a>
                  )}
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-full bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
                  <LucideIcon name="Clock" size={19} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Horarios</h4>
                  <p className={`text-sm mt-0.5 leading-relaxed ${muted}`}>{config.contact.schedule}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-full bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
                  <LucideIcon name="Phone" size={19} />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Teléfono & WhatsApp</h4>
                  <a href={`tel:${config.contact.phone.replace(/[^0-9+]/g, '')}`} className={`text-sm mt-0.5 hover:text-tenant-primary ${muted}`}>
                    {config.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className={`p-7 sm:p-8 rounded-3xl border ${isDark ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'}`}>
              <h3 className="text-xl font-serif font-bold mb-1">Solicitar cita</h3>
              <p className={`text-sm mb-6 ${muted}`}>Te confirmamos disponibilidad al momento por WhatsApp.</p>
              <form onSubmit={handleBooking} className="space-y-4">
                <input
                  type="text"
                  required
                  value={booking.name}
                  onChange={(e) => setBooking((b) => ({ ...b, name: e.target.value }))}
                  placeholder="Tu nombre"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                    isDark ? 'bg-stone-950 border-stone-700 text-white placeholder-stone-500' : 'bg-[#fcf8f6] border-stone-300 text-stone-900 placeholder-stone-400'
                  }`}
                />
                <select
                  value={booking.service}
                  onChange={(e) => setBooking((b) => ({ ...b, service: e.target.value }))}
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                    isDark ? 'bg-stone-950 border-stone-700 text-white' : 'bg-[#fcf8f6] border-stone-300 text-stone-900'
                  }`}
                >
                  <option value="">Selecciona un servicio</option>
                  {config.services.map((s, idx) => (
                    <option key={idx} value={s.name}>
                      {s.name}{s.price ? ` (${s.price})` : ''}
                    </option>
                  ))}
                </select>
                <input
                  type="datetime-local"
                  required
                  value={booking.datetime}
                  onChange={(e) => setBooking((b) => ({ ...b, datetime: e.target.value }))}
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                    isDark ? 'bg-stone-950 border-stone-700 text-white' : 'bg-[#fcf8f6] border-stone-300 text-stone-900'
                  }`}
                />
                <button
                  type="submit"
                  className="w-full bg-tenant-primary hover:opacity-90 text-white font-semibold py-3.5 rounded-full transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LucideIcon name="MessageSquare" size={17} />
                  Solicitar cita por WhatsApp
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

      {/* WHATSAPP FLOTANTE */}
      <a
        href={baseWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 w-13 h-13 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
        title="Reservar cita por WhatsApp"
      >
        <LucideIcon name="MessageSquare" size={24} />
      </a>
    </div>
  );
}
