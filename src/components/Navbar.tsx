import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, buildWhatsAppUrl } from '../data/content';
import { WhatsAppIcon } from './BrandIcons';
import { SILK_EASE } from './MotionPrimitives';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['inicio', ...NAV_LINKS.map((link) => link.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FBEAD6]/90 backdrop-blur-md border-b border-[#D3C3C4]/80 shadow-[0_10px_30px_-20px_rgba(45,20,26,0.2)]'
          : 'bg-[#FBEAD6]/78 backdrop-blur-sm border-b border-[#D3C3C4]/45'
      }`}
    >
      {/* Fluid scroll progress gradient hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
        className="h-[2px] w-full bg-gradient-to-r from-[#C87D87] via-[#414A2E] to-[#F0C4CB] will-change-transform"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="font-headline text-2xl font-medium tracking-tight text-[#2D141A] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#414A2E]"
        >
          Antonella
        </a>

        {/* Zone 2: Clean single-line text nav links with scroll-synced underline */}
        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#414A2E] ${
                  isActive
                    ? 'text-[#414A2E]'
                    : 'text-[#4F4445] hover:text-[#414A2E]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#414A2E] to-[#C87D87]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#414A2E] px-5 py-2.5 text-sm font-medium text-[#FBEAD6] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2D141A] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Agendar cita</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D3C3C4] bg-[#FFF5EA]/85 text-[#2D141A] transition-colors duration-200 hover:bg-[#F0C4CB] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated mobile drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: SILK_EASE }}
            className="overflow-hidden border-t border-[#D3C3C4]/75 bg-gradient-to-b from-[#FFF5EA] to-[#FBEAD6] lg:hidden"
          >
            <nav
              className="flex flex-col gap-1 px-6 py-5"
              aria-label="Navegación móvil"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.3, ease: SILK_EASE }}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-[#2D141A] transition-colors hover:bg-[#F0C4CB]/45 hover:text-[#414A2E]"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-sheen mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#414A2E] px-6 py-3 text-sm font-medium text-[#FBEAD6]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Escribir por WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
