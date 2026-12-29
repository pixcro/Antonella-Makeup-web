import { ArrowUp } from 'lucide-react';
import { INSTAGRAM_URL, TIKTOK_URL, buildWhatsAppUrl } from '../data/content';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';
import { FadeRise } from './MotionPrimitives';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#2D141A] via-[#271117] to-[#1F0D12] text-[#FBEAD6]">
      {/* Subtle luminous Antique Rose & Dried Thyme gradient edge */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#C87D87]/75 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
        <FadeRise y={18}>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex flex-col gap-1.5">
              <span className="font-headline text-2xl font-medium tracking-tight text-[#FBEAD6]">
                Antonella Pisani
              </span>
              <p className="text-xs font-light tracking-wide text-[#F0C4CB]">
                Maquillaje profesional
                <span className="mx-2 text-[#C87D87]" aria-hidden="true">·</span>
                Cursos
                <span className="mx-2 text-[#C87D87]" aria-hidden="true">·</span>
                Creación de contenido
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#FBEAD6] transition-colors duration-200 hover:text-[#F0C4CB]"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#FBEAD6] transition-colors duration-200 hover:text-[#F0C4CB]"
              >
                <TikTokIcon className="h-4 w-4" />
                <span>TikTok</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F0C4CB] transition-colors duration-200 hover:text-[#FBEAD6]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Volver arriba"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F0C4CB]/30 bg-white/5 text-[#F0C4CB] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6B7556] hover:border-[#6B7556] hover:text-[#FBEAD6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0C4CB]"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </FadeRise>
      </div>
    </footer>
  );
}
