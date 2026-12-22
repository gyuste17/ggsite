'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronRight, Pause, Play } from 'lucide-react';

export interface HeroSlide {
  id: string;
  label: string;
  eyebrow: string;
  line1: string;
  line2: string;
  accentWord: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryHref: string;
  secondaryLabel: string;
  image: string;
  imageAlt: string;
  // Look & feel tokens
  isDark: boolean;
  bg: string;
  bgRgb: string;
  ink: string;
  mutedInk: string;
  accent: string;
  accentInk: string;
  fontFamily: string;
  headingTracking: string;
  headingWeight: number;
  accentItalic?: boolean;
  buttonRadius: string;
}

export const HERO_DURATION_MS = 2200;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'fitness',
    label: 'Fitness',
    eyebrow: 'ESTUDIO & ENTRENAMIENTO',
    line1: 'Más energía,',
    line2: 'más reservas,',
    accentWord: 'más socios.',
    subtitle:
      'Tu web profesional a coste cero con dominio propio. Revisamos tus seguros y la lanzamos lista para convertir visitas en clientes.',
    ctaLabel: 'Ver plantillas',
    ctaHref: '#templates',
    secondaryHref: '#how-it-works',
    secondaryLabel: 'Cómo funciona',
    image:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1800&q=80',
    imageAlt: 'Entrenamiento funcional en estudio fitness moderno',
    isDark: true,
    bg: '#090c0a',
    bgRgb: '9, 12, 10',
    ink: '#f8faf8',
    mutedInk: 'rgba(226, 232, 226, 0.78)',
    accent: '#9ef05a',
    accentInk: '#091107',
    fontFamily: 'var(--font-syne), var(--font-inter), sans-serif',
    headingTracking: '-0.03em',
    headingWeight: 700,
    buttonRadius: '6px',
  },
  {
    id: 'restaurante',
    label: 'Restauración',
    eyebrow: 'BARES & RESTAURANTES · DEMO REAL',
    line1: 'El sabor que',
    line2: 'llena cada mesa',
    accentWord: 'de tu barrio.',
    subtitle:
      'Carta digital, horarios y reservas directas por WhatsApp sin pagar alta ni mensualidades. Tú te ocupas de la cocina, nosotros de tu web.',
    ctaLabel: 'Ver demo Bar Paco',
    ctaHref: '/site/barpaco',
    secondaryHref: '#templates',
    secondaryLabel: 'Todas las demos',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=80',
    imageAlt: 'Ambiente cálido de restaurante y barra de tapas',
    isDark: true,
    bg: '#130d09',
    bgRgb: '19, 13, 9',
    ink: '#fdf8f3',
    mutedInk: 'rgba(245, 232, 220, 0.8)',
    accent: '#f59e0b',
    accentInk: '#1c1005',
    fontFamily: 'var(--font-outfit), var(--font-inter), sans-serif',
    headingTracking: '-0.025em',
    headingWeight: 800,
    buttonRadius: '9999px',
  },
  {
    id: 'belleza',
    label: 'Belleza',
    eyebrow: 'PELUQUERÍA & ESTÉTICA · DEMO REAL',
    line1: 'Una imagen',
    line2: 'que refleja',
    accentWord: 'tu estilo.',
    subtitle:
      'Diseño editorial elegante con lista de tratamientos, galería vertical y citas por WhatsApp. Lista bajo tu propio dominio a coste cero.',
    ctaLabel: 'Ver demo Ana Estilistas',
    ctaHref: '/site/peluqueriaana',
    secondaryHref: '#templates',
    secondaryLabel: 'Todas las demos',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=80',
    imageAlt: 'Salón de belleza y peluquería moderna',
    isDark: true,
    bg: '#1a0f15',
    bgRgb: '26, 15, 21',
    ink: '#fdf6f9',
    mutedInk: 'rgba(246, 228, 237, 0.8)',
    accent: '#f4a4c0',
    accentInk: '#260b16',
    fontFamily: 'var(--font-playfair), Georgia, serif',
    headingTracking: '-0.015em',
    headingWeight: 700,
    accentItalic: true,
    buttonRadius: '9999px',
  },
  {
    id: 'servicios',
    label: 'Servicios',
    eyebrow: 'OFICIOS & URGENCIAS · DEMO REAL',
    line1: 'Tu web lista',
    line2: 'para recibir',
    accentWord: 'llamadas hoy.',
    subtitle:
      'Pensada para fontaneros, electricistas y técnicos. Botón de urgencias 24h, tarifas claras y presupuesto cerrado por WhatsApp.',
    ctaLabel: 'Ver demo Fontanería Gómez',
    ctaHref: '/site/fontaneriagomez',
    secondaryHref: '#templates',
    secondaryLabel: 'Todas las demos',
    image:
      'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=1800&q=80',
    imageAlt: 'Servicio técnico profesional de fontanería y reparaciones',
    isDark: true,
    bg: '#08111e',
    bgRgb: '8, 17, 30',
    ink: '#f1f7fd',
    mutedInk: 'rgba(203, 221, 240, 0.8)',
    accent: '#38bdf8',
    accentInk: '#061524',
    fontFamily: 'var(--font-space-grotesk), var(--font-inter), sans-serif',
    headingTracking: '-0.03em',
    headingWeight: 700,
    buttonRadius: '10px',
  },
  {
    id: 'cafeteria',
    label: 'Cafetería',
    eyebrow: 'CAFÉ DE ESPECIALIDAD & OBRADOR',
    line1: 'El aroma de',
    line2: 'cada mañana',
    accentWord: 'hecho web.',
    subtitle:
      'Estética cálida y artesanal con tu carta de cafés, desayunos y encargos. Estrena tu dominio propio a cambio de revisar tus seguros.',
    ctaLabel: 'Ver plantillas',
    ctaHref: '#templates',
    secondaryHref: '#how-it-works',
    secondaryLabel: 'Cómo funciona',
    image:
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1800&q=80',
    imageAlt: 'Cafetería luminosa con barra de madera cálida',
    isDark: false,
    bg: '#f5efe6',
    bgRgb: '245, 239, 230',
    ink: '#1f1610',
    mutedInk: 'rgba(54, 38, 27, 0.78)',
    accent: '#9a5420',
    accentInk: '#fffaf4',
    fontFamily: 'var(--font-lora), Georgia, serif',
    headingTracking: '-0.02em',
    headingWeight: 700,
    accentItalic: true,
    buttonRadius: '9999px',
  },
  {
    id: 'clinica',
    label: 'Clínica',
    eyebrow: 'SALUD, DENTAL & FISIOTERAPIA',
    line1: 'Confianza clara',
    line2: 'desde el primer',
    accentWord: 'clic.',
    subtitle:
      'Presencia sobria y limpia que transmite rigor desde el móvil. Alojada en Cloudflare con SSL automático y sin cuotas mensuales.',
    ctaLabel: 'Ver plantillas',
    ctaHref: '#templates',
    secondaryHref: '#how-it-works',
    secondaryLabel: 'Cómo funciona',
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1800&q=80',
    imageAlt: 'Interior minimalista de clínica moderna',
    isDark: false,
    bg: '#eef5f4',
    bgRgb: '238, 245, 244',
    ink: '#0d2624',
    mutedInk: 'rgba(20, 56, 53, 0.76)',
    accent: '#0f766e',
    accentInk: '#ffffff',
    fontFamily: 'var(--font-inter), sans-serif',
    headingTracking: '-0.035em',
    headingWeight: 800,
    buttonRadius: '10px',
  },
];

interface Props {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  autoPlayEnabled?: boolean;
}

export default function MorphingHero({
  activeIndex,
  onSelectIndex,
  autoPlayEnabled = true,
}: Props) {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const slide = HERO_SLIDES[activeIndex];
  const isPlaying = autoPlayEnabled && !paused && !hovered;

  useEffect(() => {
    if (!isPlaying) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      onSelectIndex((activeIndex + 1) % HERO_SLIDES.length);
    }, HERO_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPlaying, onSelectIndex]);

  const desktopGradient = `linear-gradient(90deg, rgb(${slide.bgRgb}) 0%, rgba(${slide.bgRgb}, 0.98) 32%, rgba(${slide.bgRgb}, 0.86) 50%, rgba(${slide.bgRgb}, 0.36) 72%, rgba(${slide.bgRgb}, 0.08) 100%)`;
  const mobileGradient = `linear-gradient(180deg, rgba(${slide.bgRgb}, 0.92) 0%, rgba(${slide.bgRgb}, 0.86) 55%, rgba(${slide.bgRgb}, 0.72) 100%)`;

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative z-10 w-full min-h-[calc(100svh-4rem)] sm:h-[calc(100svh-4rem)] sm:min-h-[460px] sm:max-h-[820px] flex flex-col justify-between overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: slide.bg }}
      aria-label="Ejemplos visuales de estilos web por sector"
    >
      {/* Capas de imágenes apiladas con crossfade suave */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((s, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={s.id}
              src={s.image}
              alt={s.imageAlt}
              aria-hidden={!isActive}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 w-full h-full object-cover object-center sm:object-right transition-all duration-700 ease-out select-none ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
            />
          );
        })}

        {/* Degradado izquierda -> derecha (escritorio) */}
        <div
          className="hidden sm:block absolute inset-0 transition-all duration-500"
          style={{ background: desktopGradient }}
        />
        {/* Degradado vertical legible (móvil) */}
        <div
          className="sm:hidden absolute inset-0 transition-all duration-500"
          style={{ background: mobileGradient }}
        />
      </div>

      {/* Contenido principal alineado a la izquierda */}
      <div className="relative z-10 flex-1 flex items-center w-full max-w-6xl mx-auto px-5 sm:px-6 pt-8 sm:pt-10 lg:pt-12 pb-6 sm:pb-8">
        <div key={slide.id} className="max-w-2xl hero-fade-up">
          <p
            className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 transition-colors duration-500"
            style={{ color: slide.accent }}
          >
            {slide.eyebrow}
          </p>

          <h1
            className="text-[2.35rem] sm:text-[clamp(2.5rem,7.2vh,4.55rem)] leading-[1.03] mb-4 sm:mb-5 transition-colors duration-500"
            style={{
              fontFamily: slide.fontFamily,
              fontWeight: slide.headingWeight,
              letterSpacing: slide.headingTracking,
              color: slide.ink,
            }}
          >
            <span className="block">{slide.line1}</span>
            <span className="block">{slide.line2}</span>
            <span
              className="block"
              style={{
                color: slide.accent,
                fontStyle: slide.accentItalic ? 'italic' : 'normal',
              }}
            >
              {slide.accentWord}
            </span>
          </h1>

          <p
            className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg mb-5 sm:mb-7 transition-colors duration-500"
            style={{ color: slide.mutedInk }}
          >
            {slide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={slide.ctaHref}
              className="inline-flex items-center justify-center gap-2.5 font-semibold px-5 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base transition-all duration-300 hover:brightness-110 active:scale-[0.98] shadow-lg"
              style={{
                backgroundColor: slide.accent,
                color: slide.accentInk,
                borderRadius: slide.buttonRadius,
              }}
            >
              <span>{slide.ctaLabel}</span>
              <ArrowRight size={17} />
            </a>

            <a
              href={slide.secondaryHref}
              className="inline-flex items-center justify-center font-semibold px-5 py-3 sm:py-3.5 text-sm sm:text-base border transition-all duration-300 hover:opacity-100 opacity-90"
              style={{
                color: slide.ink,
                borderColor: slide.isDark
                  ? 'rgba(255, 255, 255, 0.22)'
                  : 'rgba(15, 23, 42, 0.18)',
                borderRadius: slide.buttonRadius,
                backgroundColor: slide.isDark
                  ? 'rgba(255, 255, 255, 0.06)'
                  : 'rgba(255, 255, 255, 0.65)',
              }}
            >
              {slide.secondaryLabel}
            </a>
          </div>
        </div>
      </div>

      {/* Selector inferior de sectores + barra de progreso */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-6 pb-5 sm:pb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3.5 flex-1">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className="text-left group cursor-pointer focus:outline-none"
                  aria-label={`Ver estilo ${s.label}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <div
                    className="h-[2.5px] w-full rounded-full overflow-hidden mb-1.5"
                    style={{
                      backgroundColor: slide.isDark
                        ? 'rgba(255,255,255,0.2)'
                        : 'rgba(15,23,42,0.16)',
                    }}
                  >
                    {isActive && (
                      <div
                        key={`${s.id}-${isPlaying ? 'run' : 'stop'}`}
                        className="h-full w-full hero-progress-fill"
                        style={{
                          backgroundColor: slide.accent,
                          animationDuration: `${HERO_DURATION_MS}ms`,
                          animationPlayState: isPlaying ? 'running' : 'paused',
                        }}
                      />
                    )}
                  </div>
                  <span
                    className="block text-[11px] font-semibold tracking-wide truncate transition-opacity duration-300"
                    style={{
                      color: isActive ? slide.ink : slide.mutedInk,
                      opacity: isActive ? 1 : 0.7,
                    }}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="w-8 h-8 rounded-full border flex items-center justify-center transition-all hover:brightness-110 active:scale-95 cursor-pointer"
              style={{
                borderColor: slide.isDark
                  ? 'rgba(255,255,255,0.22)'
                  : 'rgba(15,23,42,0.18)',
                color: slide.ink,
                backgroundColor: slide.isDark
                  ? 'rgba(255,255,255,0.06)'
                  : 'rgba(255,255,255,0.65)',
              }}
              aria-label={paused ? 'Reanudar rotación de estilos' : 'Pausar rotación de estilos'}
              title={paused ? 'Reanudar' : 'Pausar'}
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
            </button>

            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % HERO_SLIDES.length)}
              className="w-8 h-8 rounded-full border flex items-center justify-center transition-all hover:brightness-110 active:scale-95 cursor-pointer"
              style={{
                borderColor: slide.isDark
                  ? 'rgba(255,255,255,0.22)'
                  : 'rgba(15,23,42,0.18)',
                color: slide.ink,
                backgroundColor: slide.isDark
                  ? 'rgba(255,255,255,0.06)'
                  : 'rgba(255,255,255,0.65)',
              }}
              aria-label="Siguiente diseño"
              title="Siguiente diseño"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
