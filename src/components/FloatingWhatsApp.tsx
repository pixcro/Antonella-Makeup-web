import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl } from '../data/content';
import { WhatsAppIcon } from './BrandIcons';
import { SILK_EASE } from './MotionPrimitives';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          transition={{ duration: 0.32, ease: SILK_EASE }}
          className="fixed bottom-5 right-5 z-30 flex items-center"
        >
          <a
            href={buildWhatsAppUrl('Hola Antonella, me gustaría agendar o consultar información.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir a Antonella por WhatsApp"
            className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#F0C4CB]/55 bg-[#414A2E]/95 text-[#FBEAD6] shadow-[0_12px_28px_-10px_rgba(45,20,26,0.45)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D141A] hover:border-[#F0C4CB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
          >
            <span
              className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-[#D3C3C4]/80 bg-[#FFF5EA]/95 px-3 py-1.5 text-xs font-medium text-[#2D141A] shadow-sm opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 sm:block"
              aria-hidden="true"
            >
              WhatsApp
            </span>
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
