import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { IMAGES, buildWhatsAppUrl } from '../data/content';
import { WhatsAppIcon } from './BrandIcons';
import { SILK_EASE } from './MotionPrimitives';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  // Scroll-linked depth parallax & gentle fade-out as user leaves the hero
  const textY = useTransform(smoothScroll, [0, 1], [0, -68]);
  const textOpacity = useTransform(smoothScroll, [0, 0.78], [1, 0.12]);
  const portraitY = useTransform(smoothScroll, [0, 1], [0, 56]);
  const portraitScale = useTransform(smoothScroll, [0, 1], [1, 1.06]);
  const auraY = useTransform(smoothScroll, [0, 1], [0, -45]);
  const auraScale = useTransform(smoothScroll, [0, 1], [1, 1.16]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#FBEAD6] via-[#FFF5EA] to-[#F5DECE] pt-10 pb-14 md:pt-16 md:pb-20"
    >
      {/* Dynamic soft radial gradient glows drifting slowly */}
      <motion.div
        style={{ y: auraY, scale: auraScale }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[4%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(240,196,203,0.88)_0%,rgba(200,125,135,0.28)_46%,transparent_72%)] blur-2xl ambient-silk-a md:h-[560px] md:w-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-80px] -left-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(229,188,169,0.62)_0%,rgba(107,117,86,0.14)_52%,transparent_74%)] blur-2xl ambient-silk-b md:h-[460px] md:w-[460px]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial typography column */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="flex flex-col items-start gap-6 lg:col-span-6 will-change-transform"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SILK_EASE }}
            className="text-sm font-medium tracking-wide text-[#414A2E]"
          >
            <span>Maquilladora profesional</span>
            <span className="mx-2 text-[#C87D87]" aria-hidden="true">·</span>
            <span>Creadora de contenido</span>
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 44 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: SILK_EASE }}
              className="font-display text-6xl font-medium leading-[0.94] tracking-[-0.025em] text-[#2D141A] sm:text-7xl md:text-[88px] text-balance"
            >
              Antonella{' '}
              <span className="italic font-normal text-[#414A2E]">Pisani</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.22, ease: SILK_EASE }}
            className="max-w-[54ch] text-base font-light leading-7 text-[#4F4445] md:text-[17px] text-pretty"
          >
            Transformo cada ocasión especial en un recuerdo inolvidable con
            maquillaje a medida y ayudo a marcas y negocios a contar su historia
            en redes con naturalidad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: SILK_EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#414A2E] to-[#566141] px-7 py-3.5 text-sm font-medium text-[#FBEAD6] whitespace-nowrap shadow-[0_14px_30px_-14px_rgba(65,74,46,0.52)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#2D141A] hover:to-[#414A2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Reservar por WhatsApp</span>
            </a>

            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D3C3C4] bg-[#F0C4CB]/85 px-7 py-3.5 text-sm font-medium text-[#2D141A] whitespace-nowrap backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C87D87] hover:bg-[#C87D87]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
            >
              <span>Explorar servicios</span>
            </a>
          </motion.div>

          {/* Subtle scroll-down hint */}
          <motion.a
            href="#sobre-mi"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-4 hidden items-center gap-2 text-xs font-medium text-[#4F4445] transition-colors hover:text-[#414A2E] md:inline-flex"
          >
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown className="h-4 w-4 text-[#6B7556]" aria-hidden="true" />
            </motion.span>
            <span>Desliza para descubrir</span>
          </motion.a>
        </motion.div>

        {/* Right cutout portrait with scroll parallax & silky fade mask */}
        <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
          {/* Soft blush & antique-rose halo framed behind Antonella */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 bottom-6 top-8 rounded-full bg-gradient-to-tr from-[#F0C4CB]/85 via-[#E5BCA9]/50 to-[#C87D87]/35 blur-2xl"
          />

          <motion.div
            style={{ y: portraitY, scale: portraitScale }}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.14, ease: SILK_EASE }}
            className="relative z-10 w-full max-w-[460px] will-change-transform lg:max-w-[500px]"
          >
            {portraitFailed ? (
              <div className="flex aspect-[3/4] w-full items-center justify-center rounded-3xl bg-gradient-to-br from-[#F0C4CB] via-[#FFF5EA] to-[#E5BCA9] p-8 text-center">
                <span className="font-display text-4xl text-[#2D141A]">Antonella Pisani</span>
              </div>
            ) : (
              <img
                src={IMAGES.heroPortrait}
                alt="Retrato editorial de Antonella Pisani, maquilladora y creadora de contenido"
                referrerPolicy="no-referrer"
                className="hero-portrait-mask mx-auto h-auto w-full object-contain drop-shadow-[0_24px_45px_rgba(45,20,26,0.14)]"
                onError={() => setPortraitFailed(true)}
              />
            )}
          </motion.div>
        </div>
      </div>

      {/* Seamless bottom gradient fade into the marquee band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBEAD6] to-transparent"
      />
    </section>
  );
}
