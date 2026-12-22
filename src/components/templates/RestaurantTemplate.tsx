'use client';

import React, { useState } from 'react';
import { SiteConfig } from '@/types/site';
import LucideIcon from './Shared/LucideIcon';
import DemoBar from './Shared/DemoBar';

interface Props {
  config: SiteConfig;
}

export default function RestaurantTemplate({ config }: Props) {
  const isDark = config.theme.dark;
  const cleanPhone = config.contact.phone.replace(/[^0-9]/g, '');
  const baseWhatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    config.contact.whatsappMessage || `Hola, me gustaría reservar mesa en ${config.name}.`
  )}`;

  const [reservation, setReservation] = useState({
    name: '',
    guests: '2',
    datetime: '',
  });

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola ${config.name}, quiero solicitar una reserva:
- Nombre: ${reservation.name}
- Personas: ${reservation.guests}
- Fecha y hora: ${reservation.datetime || 'Por confirmar'}`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const bg = isDark ? 'bg-[#0f0c0a] text-stone-100' : 'bg-[#faf7f2] text-stone-900';
  const muted = isDark ? 'text-stone-400' : 'text-stone-600';
  const border = isDark ? 'border-stone-800' : 'border-stone-200/90';

  return (
    <div className={`min-h-screen w-full overflow-x-hidden ${bg}`}>
      <DemoBar siteName={config.name} sectorLabel="Hostelería" />

      {/* HEADER */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-lg border-b transition-colors ${
          isDark ? 'bg-[#0f0c0a]/90 border-stone-800/80' : 'bg-[#faf7f2]/90 border-stone-200/80'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="text-xl sm:text-2xl font-serif font-bold tracking-tight flex items-center gap-2">
            <span className="text-tenant-primary">
              <LucideIcon name="Utensils" size={22} />
            </span>
            <span className="truncate">{config.name}</span>
          </a>

          <nav className={`hidden md:flex items-center gap-7 text-sm font-medium ${muted}`}>
            <a href="#menu" className="hover:text-tenant-primary transition-colors">Carta</a>
            <a href="#about" className="hover:text-tenant-primary transition-colors">Historia</a>
            <a href="#gallery" className="hover:text-tenant-primary transition-colors">Ambiente</a>
            <a href="#contact" className="hover:text-tenant-primary transition-colors">Reservas</a>
          </nav>

          <a
            href={baseWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-tenant-primary text-white font-semibold px-4 sm:px-5 py-2.5 rounded-full hover:opacity-90 transition text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap shadow-sm"
          >
            <LucideIcon name="MessageCircle" size={16} />
            <span>Reservar mesa</span>
          </a>
        </div>
      </header>

      {/* HERO INMERSIVO */}
      <section className="relative min-h-[80vh] flex items-end sm:items-center py-16 sm:py-24 px-5 sm:px-6 overflow-hidden bg-stone-950">
        {config.hero.backgroundImage && (
          <div className="absolute inset-0 z-0">
            <img
              src={config.hero.backgroundImage}
              alt={config.name}
              className="w-full h-full object-cover opacity-70 scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/55 to-stone-950/35" />
          </div>
        )}

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="max-w-2xl text-white">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200 mb-5">
              <span className="w-6 h-px bg-amber-200" />
              {config.tagline || `${config.name} · ${config.contact.city}`}
            </p>
            <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight leading-[1.08] mb-6">
              {config.hero.title}
            </h1>
            <p className="text-base sm:text-xl text-stone-200 leading-relaxed mb-9 max-w-xl">
              {config.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#menu"
                className="bg-tenant-primary hover:opacity-90 text-white font-semibold px-7 py-3.5 rounded-full transition inline-flex items-center justify-center gap-2 text-sm sm:text-base shadow-lg"
              >
                Ver la carta
                <LucideIcon name="ArrowRight" size={17} />
              </a>
              <a
                href="#contact"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/25 font-semibold px-7 py-3.5 rounded-full transition inline-flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                Horarios y ubicación
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      {config.stats && config.stats.length > 0 && (
        <section className={`border-b ${border} ${isDark ? 'bg-stone-950/60' : 'bg-white'}`}>
          <div className="max-w-6xl mx-auto px-5 sm:px-6 py-8 grid grid-cols-3 gap-4 text-center">
            {config.stats.map((stat, i) => (
              <div key={i}>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-tenant-primary">
                  {stat.value}
                </p>
                <p className={`text-[11px] sm:text-xs font-medium uppercase tracking-wider mt-1 ${muted}`}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CARTA / ESPECIALIDADES */}
      <section id="menu" className="py-20 sm:py-24 px-5 sm:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-tenant-primary">
              Nuestra cocina
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight mt-2">
              Platos de la casa
            </h2>
          </div>
          <p className={`text-sm sm:text-base max-w-sm ${muted}`}>
            Elaborados cada día con producto fresco de temporada. Pregunta por nuestras sugerencias fuera de carta.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {config.services.map((dish, i) => (
            <article
              key={i}
              className={`group flex flex-col sm:flex-row gap-5 p-4 sm:p-5 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                isDark ? 'bg-stone-900/70 border-stone-800' : 'bg-white border-stone-200/80'
              }`}
            >
              {dish.imageUrl && (
                <div className="sm:w-36 sm:h-36 w-full h-48 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={dish.imageUrl}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="flex flex-col justify-between flex-grow min-w-0">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <h3 className="font-serif font-bold text-lg sm:text-xl leading-snug">
                      {dish.name}
                    </h3>
                    {dish.price && (
                      <span className="text-tenant-primary font-bold text-base sm:text-lg whitespace-nowrap">
                        {dish.price}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${muted}`}>
                    {dish.description}
                  </p>
                </div>
                <div className="mt-4">
                  <a
                    href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                      `Hola ${config.name}, me gustaría encargar o reservar para probar: ${dish.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-tenant-primary hover:underline inline-flex items-center gap-1"
                  >
                    Encargar por WhatsApp
                    <LucideIcon name="ExternalLink" size={12} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HISTORIA + IMAGEN */}
      <section
        id="about"
        className={`py-20 sm:py-24 px-5 sm:px-6 border-t border-b ${border} ${
          isDark ? 'bg-stone-950/50' : 'bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-tenant-primary">
              Nuestra historia
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight mt-2 mb-5">
              Tradición, cercanía y buen producto
            </h2>
            <p className={`text-base sm:text-lg leading-relaxed mb-8 ${muted}`}>
              {config.about}
            </p>
            {config.features && (
              <div className="grid sm:grid-cols-3 gap-5 pt-6 border-t border-stone-200/70">
                {config.features.map((feat, i) => (
                  <div key={i}>
                    <div className="text-tenant-primary mb-2">
                      {feat.icon && <LucideIcon name={feat.icon} size={20} />}
                    </div>
                    <h4 className="font-bold text-sm mb-1">{feat.title}</h4>
                    <p className={`text-xs leading-relaxed ${muted}`}>{feat.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="md:col-span-6">
            {config.gallery && config.gallery[0] && (
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={config.gallery[0]}
                  alt={`Interior de ${config.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* GALERÍA + RESEÑAS */}
      {config.gallery && config.gallery.length > 1 && (
        <section id="gallery" className="py-20 sm:py-24 px-5 sm:px-6 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-tenant-primary">
              Ambiente
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mt-2">
              Nuestro rincón en fotos
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            {config.gallery.map((img, i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden group shadow-sm">
                <img
                  src={img}
                  alt={`${config.name} foto ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          {config.testimonials && config.testimonials.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6">
              {config.testimonials.map((t, i) => (
                <blockquote
                  key={i}
                  className={`p-7 rounded-2xl border ${
                    isDark ? 'bg-stone-900/60 border-stone-800' : 'bg-white border-stone-200/80'
                  }`}
                >
                  <div className="flex gap-1 text-amber-500 mb-3">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <LucideIcon key={n} name="Star" size={14} className="fill-amber-500" />
                    ))}
                  </div>
                  <p className="font-serif text-lg leading-relaxed mb-4">“{t.quote}”</p>
                  <footer className={`text-xs font-semibold uppercase tracking-wider ${muted}`}>
                    {t.name}{t.role ? ` · ${t.role}` : ''}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </section>
      )}

      {/* CONTACTO & RESERVAS */}
      <section
        id="contact"
        className={`py-20 sm:py-24 px-5 sm:px-6 border-t ${border} ${
          isDark ? 'bg-stone-950' : 'bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-14">
          <div className="md:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-tenant-primary">
              Te esperamos
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight mt-2 mb-8">
              Horarios y ubicación
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-tenant-primary/10 text-tenant-primary flex items-center justify-center flex-shrink-0">
                  <LucideIcon name="MapPin" size={20} />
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
                      Abrir en Google Maps
                    </a>
                  )}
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
                  <LucideIcon name="Phone" size={20} />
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
            <div className={`p-7 sm:p-8 rounded-3xl border ${isDark ? 'bg-stone-900 border-stone-800' : 'bg-[#faf7f2] border-stone-200'}`}>
              <h3 className="text-xl font-serif font-bold mb-1">Reserva tu mesa</h3>
              <p className={`text-sm mb-6 ${muted}`}>Confirmación directa por WhatsApp en un clic.</p>
              <form onSubmit={handleReservation} className="space-y-4">
                <div>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${muted}`}>
                    Nombre
                  </label>
                  <input
                    type="text"
                    required
                    value={reservation.name}
                    onChange={(e) => setReservation((r) => ({ ...r, name: e.target.value }))}
                    placeholder="Tu nombre"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                      isDark ? 'bg-stone-950 border-stone-700 text-white placeholder-stone-500' : 'bg-white border-stone-300 text-stone-900 placeholder-stone-400'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${muted}`}>
                    Personas
                  </label>
                  <select
                    value={reservation.guests}
                    onChange={(e) => setReservation((r) => ({ ...r, guests: e.target.value }))}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                      isDark ? 'bg-stone-950 border-stone-700 text-white' : 'bg-white border-stone-300 text-stone-900'
                    }`}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${muted}`}>
                    Fecha y hora
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={reservation.datetime}
                    onChange={(e) => setReservation((r) => ({ ...r, datetime: e.target.value }))}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-tenant-primary/20 focus:border-tenant-primary ${
                      isDark ? 'bg-stone-950 border-stone-700 text-white' : 'bg-white border-stone-300 text-stone-900'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-tenant-primary hover:opacity-90 text-white font-semibold py-3.5 rounded-xl transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LucideIcon name="MessageCircle" size={18} />
                  Enviar reserva por WhatsApp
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
        title="Reservar por WhatsApp"
      >
        <LucideIcon name="MessageCircle" size={26} />
      </a>
    </div>
  );
}
