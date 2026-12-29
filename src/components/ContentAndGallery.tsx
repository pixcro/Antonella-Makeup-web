import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Paintbrush,
  Pause,
  Play,
  Store,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  GALLERY_FILTERS,
  GALLERY_LOOKS,
  IMAGES,
  INSTAGRAM_URL,
  TIKTOK_URL,
  VIDEOS,
  buildWhatsAppUrl,
  type GalleryLook,
} from '../data/content';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';
import { FadeRise, SILK_EASE } from './MotionPrimitives';

export function ContentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [reelFailed, setReelFailed] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const next = !isMuted;
    el.muted = next;
    setIsMuted(next);
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    setProgress(el.currentTime / el.duration);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 26,
  });

  // Scroll-linked subtle 3D settle and float for the smartphone Reel showcase
  const phoneY = useTransform(smoothProgress, [0, 0.5, 1], [48, 0, -34]);
  const phoneRotate = useTransform(smoothProgress, [0, 0.5, 1], [4, 0, -2]);
  const phoneScale = useTransform(smoothProgress, [0, 0.45, 1], [0.94, 1, 0.98]);

  return (
    <section
      id="contenido"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#FBEAD6] via-[#FFF5EA] to-[#F3DCCD] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,196,203,0.72)_0%,rgba(200,125,135,0.22)_52%,transparent_76%)] blur-3xl ambient-silk-b"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="flex flex-col gap-3">
            <FadeRise y={16}>
              <span className="text-sm font-medium text-[#6B7556]">
                Creación de contenido
              </span>
            </FadeRise>
            <FadeRise delay={0.08} y={26}>
              <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#2D141A] md:text-[46px] text-balance">
                Videos auténticos para tu marca o negocio.
              </h2>
            </FadeRise>
            <FadeRise delay={0.14} y={20} blur>
              <p className="max-w-[58ch] text-[15px] font-light leading-7 text-[#4F4445] text-pretty">
                Produzco piezas verticales listas para Reels y TikTok con
                estética cuidada, guion natural y enfoque en conversión.
              </p>
            </FadeRise>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FadeRise delay={0.18} y={24}>
              <article className="group flex h-full flex-col gap-3 rounded-2xl border border-[#D3C3C4]/80 bg-gradient-to-br from-[#FFF5EA] to-[#FBEAD6] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(45,20,26,0.24)]">
                <Paintbrush className="h-5 w-5 text-[#C87D87]" aria-hidden="true" />
                <h3 className="font-headline text-2xl font-medium text-[#2D141A]">
                  Marcas de maquillaje
                </h3>
                <p className="text-sm font-light leading-6 text-[#4F4445] text-pretty">
                  Tutoriales, swatches, reseñas honestas y demostraciones de
                  textura ideales para tiendas y lanzamientos de belleza.
                </p>
              </article>
            </FadeRise>

            <FadeRise delay={0.26} y={24}>
              <article className="group flex h-full flex-col gap-3 rounded-2xl border border-[#D3C3C4]/80 bg-gradient-to-br from-[#E5BCA9]/65 to-[#FFF5EA] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(45,20,26,0.24)]">
                <Store className="h-5 w-5 text-[#6B7556]" aria-hidden="true" />
                <h3 className="font-headline text-2xl font-medium text-[#2D141A]">
                  Negocios en general
                </h3>
                <p className="text-sm font-light leading-6 text-[#4F4445] text-pretty">
                  Contenido cercano y dinámico para cafeterías, boutiques,
                  servicios locales y emprendimientos de cualquier rubro.
                </p>
              </article>
            </FadeRise>
          </div>

          <FadeRise delay={0.32} y={18}>
            <div>
              <a
                href={buildWhatsAppUrl(
                  'Hola Antonella, quiero cotizar creación de contenido para mi negocio'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#414A2E] to-[#566141] px-7 py-3.5 text-sm font-medium text-[#FBEAD6] whitespace-nowrap shadow-[0_14px_30px_-14px_rgba(65,74,46,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#2D141A] hover:to-[#414A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
              >
                <Film className="h-4 w-4" aria-hidden="true" />
                <span>Cotizar contenido</span>
              </a>
            </div>
          </FadeRise>
        </div>

        {/* Smartphone Reel mockup with scroll-linked float & interactive preview */}
        <div className="flex justify-center lg:col-span-5">
          <motion.div
            style={{ y: phoneY, rotate: phoneRotate, scale: phoneScale }}
            className="w-full max-w-[300px] rounded-[28px] border border-[#4F4445]/35 bg-gradient-to-b from-[#3E2128] to-[#2D141A] p-2.5 shadow-[0_32px_68px_-28px_rgba(45,20,26,0.5)] will-change-transform"
          >
            <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-[#2D141A]">
              {reelFailed ? (
                <img
                  src={IMAGES.contentCreator}
                  alt="Vista previa de video vertical creado por Antonella para negocios"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  ref={videoRef}
                  src={VIDEOS.sampleReel}
                  poster={IMAGES.contentCreator}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  preload="auto"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={handleTimeUpdate}
                  onError={() => setReelFailed(true)}
                  onClick={togglePlay}
                  aria-label="Video de muestra de creación de contenido de Antonella Pisani"
                  className="h-full w-full cursor-pointer object-cover"
                />
              )}

              {/* Subtle top bar */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent" />
              <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                <span className="text-xs font-medium tracking-wide text-white drop-shadow-sm">
                  Reel · Negocios
                </span>
                <div className="flex items-center gap-2">
                  {!reelFailed && (
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Activar sonido' : 'Silenciar video'}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#FBEAD6]/90 text-[#2D141A] shadow-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0C4CB]"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#FBEAD6]/95 text-[#2D141A] shadow-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0C4CB]"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Measured bottom contrast scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/48 to-transparent p-4 pt-14 text-[#FBEAD6]">
                <p className="text-sm font-medium">@antonellapisani2</p>
                <p className="mt-0.5 text-xs text-[#F0C4CB]">
                  {isPlaying
                    ? isMuted
                      ? 'Reproduciendo en bucle · toca el altavoz para audio'
                      : 'Reproduciendo con audio'
                    : 'Video en pausa · toca para continuar'}
                </p>

                {/* Live video progress bar */}
                <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-white/25">
                  <div
                    className="h-full origin-left bg-gradient-to-r from-[#F0C4CB] to-[#C87D87] transition-transform duration-150"
                    style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, progress))})` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'todos' | 'eventos' | 'editorial' | 'glow'>('todos');
  const [selectedLook, setSelectedLook] = useState<GalleryLook | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredLooks =
    activeFilter === 'todos'
      ? GALLERY_LOOKS
      : GALLERY_LOOKS.filter((look) => look.category === activeFilter);

  useEffect(() => {
    if (!selectedLook) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedLook(null);
        return;
      }
      const idx = GALLERY_LOOKS.findIndex((item) => item.id === selectedLook.id);
      if (e.key === 'ArrowRight') {
        setSelectedLook(GALLERY_LOOKS[(idx + 1) % GALLERY_LOOKS.length]);
      } else if (e.key === 'ArrowLeft') {
        setSelectedLook(
          GALLERY_LOOKS[(idx - 1 + GALLERY_LOOKS.length) % GALLERY_LOOKS.length]
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedLook]);

  const navigateLightbox = (dir: -1 | 1) => {
    if (!selectedLook) return;
    const idx = GALLERY_LOOKS.findIndex((item) => item.id === selectedLook.id);
    setSelectedLook(
      GALLERY_LOOKS[(idx + dir + GALLERY_LOOKS.length) % GALLERY_LOOKS.length]
    );
  };

  return (
    <section
      id="redes"
      className="relative overflow-hidden border-t border-[#D3C3C4]/75 bg-gradient-to-b from-[#FFF5EA] via-[#FBEAD6] to-[#E5BCA9]/70 py-20 md:py-28"
    >
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-xl flex-col gap-3">
            <FadeRise y={16}>
              <span className="text-sm font-medium text-[#6B7556]">
                Redes sociales
              </span>
            </FadeRise>
            <FadeRise delay={0.08} y={26}>
              <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#2D141A] md:text-[46px] text-balance">
                Explora mi trabajo en tiempo real.
              </h2>
            </FadeRise>
            <FadeRise delay={0.14} y={20}>
              <p className="text-[15px] font-light leading-7 text-[#4F4445] text-pretty">
                Abre cualquier fotografía para ver detalles del look o visita
                directamente mis perfiles de Instagram y TikTok.
              </p>
            </FadeRise>
          </div>

          <FadeRise delay={0.2} y={16}>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#414A2E] px-5 py-2.5 text-sm font-medium text-[#FBEAD6] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D141A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D3C3C4] bg-[#F0C4CB]/85 px-5 py-2.5 text-sm font-medium text-[#2D141A] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C87D87] hover:border-[#C87D87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
              >
                <TikTokIcon className="h-4 w-4" />
                <span>TikTok</span>
              </a>
            </div>
          </FadeRise>
        </div>

        {/* Interactive filter bar (functional segmented tabs) */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-[#D3C3C4]/80 pb-4"
          role="tablist"
          aria-label="Filtrar looks por categoría"
        >
          {GALLERY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E] ${
                  isActive
                    ? 'text-[#FBEAD6]'
                    : 'text-[#4F4445] hover:bg-[#F0C4CB]/55 hover:text-[#2D141A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeGalleryFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#414A2E] to-[#6B7556]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid with smooth layout transitions & subtle stagger */}
        <motion.div
          layout
          className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredLooks.map((look, index) => (
              <motion.article
                key={look.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: SILK_EASE,
                }}
                whileHover={{ y: -8 }}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-[#D3C3C4]/80 bg-[#FFF5EA] p-2.5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-26px_rgba(45,20,26,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedLook(look)}
                  className="relative block w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#E5BCA9] to-[#F0C4CB] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    {failedImages[look.id] ? (
                      <div className="flex h-full w-full items-center justify-center p-4 text-center font-display text-xl text-[#2D141A]">
                        {look.title}
                      </div>
                    ) : look.video ? (
                      <video
                        src={look.video}
                        poster={look.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        aria-label={look.alt}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [look.id]: true }))
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={look.image}
                        alt={look.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [look.id]: true }))
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D141A]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </button>

                <div className="flex items-center justify-between gap-2 px-1.5 pb-1">
                  <div>
                    <h3 className="text-[15px] font-medium text-[#2D141A]">
                      {look.title}
                    </h3>
                    <p className="text-xs text-[#4F4445]">{look.categoryLabel}</p>
                  </div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver ${look.title} en Instagram`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#414A2E] transition-colors duration-200 hover:bg-[#F0C4CB]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen editorial lightbox modal */}
      <AnimatePresence>
        {selectedLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: SILK_EASE }}
            onClick={() => setSelectedLook(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedLook.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D141A]/82 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.36, ease: SILK_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-[#D3C3C4]/50 bg-gradient-to-br from-[#FBEAD6] to-[#FFF5EA] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedLook(null)}
                aria-label="Cerrar vista ampliada"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D3C3C4] bg-[#FBEAD6]/92 text-[#2D141A] transition-colors hover:bg-[#F0C4CB] focus-visible:outline-2 focus-visible:outline-[#414A2E]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative bg-[#E5BCA9] md:col-span-7">
                <div className="aspect-[3/4] max-h-[75vh] w-full overflow-hidden">
                  {selectedLook.video ? (
                    <video
                      src={selectedLook.video}
                      poster={selectedLook.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-label={selectedLook.alt}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <img
                      src={selectedLook.image}
                      alt={selectedLook.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                </div>
                <div className="absolute inset-y-0 left-3 flex items-center">
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Look anterior"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FBEAD6]/90 text-[#2D141A] shadow-sm transition-colors hover:bg-[#F0C4CB]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <div className="absolute inset-y-0 right-3 flex items-center">
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    aria-label="Siguiente look"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FBEAD6]/90 text-[#2D141A] shadow-sm transition-colors hover:bg-[#F0C4CB]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 p-7 md:col-span-5 md:p-8">
                <div className="flex flex-col gap-3 pt-4 md:pt-8">
                  <span className="text-xs font-medium text-[#6B7556]">
                    {selectedLook.categoryLabel}
                    <span className="mx-1.5 text-[#817475]" aria-hidden="true">·</span>
                    {selectedLook.finish}
                  </span>
                  <h3 className="font-display text-4xl font-medium text-[#2D141A]">
                    {selectedLook.title}
                  </h3>
                  <p className="text-sm font-light leading-7 text-[#4F4445] text-pretty">
                    {selectedLook.caption}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={buildWhatsAppUrl(selectedLook.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#414A2E] px-6 py-3 text-sm font-medium text-[#FBEAD6] transition-colors hover:bg-[#2D141A]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Agendar un look similar</span>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D3C3C4] bg-[#F0C4CB]/80 px-6 py-3 text-sm font-medium text-[#2D141A] transition-colors hover:bg-[#C87D87]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Ver más en Instagram</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
