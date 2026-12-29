import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion';

export const SILK_EASE = [0.22, 1, 0.36, 1] as const;

interface FadeRiseProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  blur?: boolean;
  className?: string;
}

/** Smooth scroll-triggered fade + vertical glide + optional crisp focus settle */
export function FadeRise({
  children,
  delay = 0,
  y = 28,
  blur = false,
  className = '',
  ...rest
}: FadeRiseProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        filter: blur ? 'blur(8px)' : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.78,
        delay,
        ease: SILK_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Hairline horizontal rule that draws across fluidly as it enters the viewport */
export function HairlineRule({
  className = '',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0.25 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.95, delay, ease: SILK_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px w-full bg-gradient-to-r from-[#414A2E]/45 via-[#C87D87]/70 to-transparent ${className}`}
      aria-hidden="true"
    />
  );
}

/** Soft scroll-linked vertical parallax wrapper for imagery and editorial frames */
export function ScrollParallax({
  children,
  offset = 36,
  className = '',
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Image wrapper with scroll-linked curtain reveal + subtle zoom settle + zero-broken-image fallback */
export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  fallbackTitle,
  priority = false,
}: {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={priority ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(10% 0% 0% 0% round 14px)' }}
      whileInView={priority ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.95, ease: SILK_EASE }}
      className={`relative overflow-hidden bg-gradient-to-br from-[#FFF5EA] via-[#E5BCA9] to-[#F0C4CB] ${aspectClass} ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#2D141A]">
          <span className="font-display text-2xl font-medium">{fallbackTitle}</span>
          <span className="mt-1 text-xs text-[#4F4445]">Antonella Pisani</span>
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          initial={priority ? { scale: 1 } : { scale: 1.07 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.15, ease: SILK_EASE }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </motion.div>
  );
}
