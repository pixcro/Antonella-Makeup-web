import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  GraduationCap,
  Heart,
  Sparkles,
  Sun,
  Video,
} from 'lucide-react';
import {
  COURSES,
  IMAGES,
  MARQUEE_ITEMS,
  SEASONAL_PROMOS,
  SERVICES,
  buildWhatsAppUrl,
  type ServiceItem,
} from '../data/content';
import {
  EditorialImage,
  FadeRise,
  HairlineRule,
  ScrollParallax,
  SILK_EASE,
} from './MotionPrimitives';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className="h-5 w-5 text-[#6B7556]" aria-hidden="true" />;
    case 'heart':
      return <Heart className="h-5 w-5 text-[#C87D87]" aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className="h-5 w-5 text-[#6B7556]" aria-hidden="true" />;
    case 'sun':
      return <Sun className="h-5 w-5 text-[#C87D87]" aria-hidden="true" />;
  }
}

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-[#D3C3C4]/75 bg-gradient-to-r from-[#FBEAD6] via-[#FFF5EA] to-[#FBEAD6] py-4"
      aria-label="Especialidades de Antonella Pisani"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FBEAD6] to-transparent md:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FBEAD6] to-transparent md:w-28"
      />
      <div className="marquee-track items-center gap-8 text-[#414A2E]">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-display text-xl font-medium italic tracking-wide md:text-2xl">
              {item}
            </span>
            <span className="text-[#C87D87] text-sm" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgGlowX = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);

  return (
    <section
      id="sobre-mi"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF5EA] via-[#FDF0E3] to-[#FBEAD6] py-20 md:py-28"
    >
      {/* Dynamic scrolling ambient glow */}
      <motion.div
        style={{ x: bgGlowX }}
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-[12%] h-[380px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(240,196,203,0.6)_0%,rgba(229,188,169,0.28)_48%,transparent_72%)] blur-3xl will-change-transform"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <ScrollParallax offset={24}>
            <div className="rounded-[22px] border border-[#D3C3C4]/80 bg-gradient-to-br from-[#FBEAD6] to-[#FFF5EA] p-2.5 shadow-[0_24px_60px_-32px_rgba(45,20,26,0.22)]">
              <EditorialImage
                src={IMAGES.studioDesk}
                alt="Estudio de maquillaje minimalista de Antonella con brochas y cosméticos en tonos rosa"
                aspectClass="aspect-[4/3]"
                fallbackTitle="Estudio de Maquillaje"
                className="rounded-[14px]"
              />
            </div>
          </ScrollParallax>
        </div>

        <div className="order-1 flex flex-col gap-5 lg:order-2 lg:col-span-7">
          <FadeRise y={18}>
            <span className="text-sm font-medium text-[#6B7556]">Sobre mí</span>
          </FadeRise>

          <FadeRise delay={0.08} y={26}>
            <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#2D141A] md:text-[48px] text-balance">
              Hola, soy <span className="italic text-[#414A2E]">Antonella</span>.
            </h2>
          </FadeRise>

          <FadeRise delay={0.14} y={24} blur>
            <p className="max-w-[60ch] text-base font-light leading-7 text-[#4F4445] md:text-[17px] text-pretty">
              Soy maquilladora profesional y creadora de contenido digital. Mi
              enfoque combina pieles luminosas, técnicas duraderas y un estilo
              delicado que respeta tu esencia en cada trazo.
            </p>
          </FadeRise>

          <FadeRise delay={0.2} y={22}>
            <p className="max-w-[60ch] text-[15px] font-light leading-7 text-[#4F4445] text-pretty">
              Además de acompañarte en tus eventos más importantes y enseñar en
              mis cursos online y presenciales, colaboro con marcas de belleza y
              todo tipo de negocios creando videos auténticos que impulsan su
              presencia en redes sociales.
            </p>
          </FadeRise>

          <HairlineRule delay={0.24} className="my-2" />

          <FadeRise delay={0.28} y={18}>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#6B7556]" aria-hidden="true" />
                <span className="text-sm font-medium text-[#2D141A]">
                  Maquillaje social y editorial
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Video className="h-4 w-4 text-[#C87D87]" aria-hidden="true" />
                <span className="text-sm font-medium text-[#2D141A]">
                  Contenido UGC y Reels
                </span>
              </div>
            </div>
          </FadeRise>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.12, 0.96]);
  const orbY = useTransform(scrollYProgress, [0, 1], [40, -50]);

  return (
    <section
      id="servicios"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#FBEAD6] via-[#FFF5EA] to-[#F3DCCD] py-20 md:py-28"
    >
      <motion.div
        style={{ scale: orbScale, y: orbY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-60px] top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(240,196,203,0.68)_0%,rgba(200,125,135,0.2)_50%,transparent_75%)] blur-3xl will-change-transform"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <FadeRise y={16}>
            <span className="text-sm font-medium text-[#6B7556]">
              Servicios de maquillaje
            </span>
          </FadeRise>
          <FadeRise delay={0.08} y={26}>
            <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#2D141A] md:text-[46px] text-balance">
              Looks pensados para cada momento del año.
            </h2>
          </FadeRise>
          <FadeRise delay={0.14} y={20} blur>
            <p className="text-[15px] font-light leading-7 text-[#4F4445] text-pretty">
              Atención personalizada todo el año con productos de alta duración
              y preparación de piel incluida.
            </p>
          </FadeRise>
        </div>

        {/* 4 Year-round service cards with staggered entrance */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 32, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.72,
                delay: index * 0.08,
                ease: SILK_EASE,
              }}
              whileHover={{ y: -6 }}
              className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#D3C3C4]/80 bg-gradient-to-b from-[#FFF5EA] to-[#FBEAD6] p-6 transition-shadow duration-300 hover:shadow-[0_22px_42px_-24px_rgba(45,20,26,0.24)]"
            >
              {/* Subtle blush + bisque gradient reveal on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F0C4CB]/0 via-[#F0C4CB]/0 to-[#C87D87]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <ServiceIcon icon={service.icon} />
                  <span className="text-xs font-medium text-[#817475] tabular-nums">
                    {service.index}
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-medium text-[#2D141A]">
                  {service.title}
                </h3>
                <p className="text-sm font-light leading-6 text-[#4F4445] text-pretty">
                  {service.description}
                </p>
              </div>

              <div className="relative flex items-center justify-between gap-2 border-t border-[#D3C3C4]/70 pt-4">
                <span className="text-xs text-[#4F4445]">{service.duration}</span>
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Consultar por ${service.title}`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#414A2E] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#414A2E] group-hover:text-[#FBEAD6]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Seasonal promo banner cards with Blush, Antique Rose & Bisque gradients */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {SEASONAL_PROMOS.map((promo, index) => (
            <motion.article
              key={promo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: SILK_EASE,
              }}
              whileHover={{ y: -4 }}
              className={`group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-[#D3C3C4]/85 p-7 transition-shadow duration-300 hover:shadow-[0_24px_48px_-26px_rgba(45,20,26,0.28)] ${
                promo.tone === 'rose'
                  ? 'bg-gradient-to-br from-[#F0C4CB] via-[#E8B7BD] to-[#DC9FA8]'
                  : 'bg-gradient-to-br from-[#E5BCA9] via-[#EED0BF] to-[#F0C4CB]'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FFF5EA]/40 blur-2xl transition-transform duration-500 group-hover:scale-125"
              />

              <div className="relative flex flex-col gap-3">
                <span className="text-xs font-medium tracking-wide text-[#414A2E]">
                  {promo.season}
                </span>
                <h3 className="font-headline text-3xl font-medium text-[#2D141A]">
                  {promo.title}
                </h3>
                <p className="max-w-[52ch] text-[15px] font-light leading-7 text-[#2D141A]/85 text-pretty">
                  {promo.description}
                </p>
              </div>

              <div className="relative">
                <a
                  href={buildWhatsAppUrl(promo.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#414A2E] px-6 py-3 text-sm font-medium text-[#FBEAD6] whitespace-nowrap transition-all duration-200 hover:bg-[#2D141A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E]"
                >
                  <span>{promo.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CoursesSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const driftY = useTransform(scrollYProgress, [0, 1], [-30, 35]);

  return (
    <section
      id="cursos"
      ref={ref}
      className="relative overflow-hidden border-y border-[#D3C3C4]/75 bg-gradient-to-b from-[#FFF5EA] via-[#F2D5C5] to-[#FBEAD6] py-20 md:py-28"
    >
      <motion.div
        style={{ y: driftY }}
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/3 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(107,117,86,0.2)_0%,transparent_70%)] blur-3xl will-change-transform"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <FadeRise y={16}>
            <span className="text-sm font-medium text-[#6B7556]">
              Academia y mentorías
            </span>
          </FadeRise>
          <FadeRise delay={0.08} y={26}>
            <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[#2D141A] md:text-[46px] text-balance">
              Aprende a maquillarte a tu ritmo.
            </h2>
          </FadeRise>
          <FadeRise delay={0.14} y={20} blur>
            <p className="text-[15px] font-light leading-7 text-[#4F4445] text-pretty">
              Elige la modalidad que mejor se adapte a ti, desde clases grupales
              accesibles hasta práctica individual presencial.
            </p>
          </FadeRise>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {COURSES.map((course, index) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 34, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.78,
                delay: index * 0.1,
                ease: SILK_EASE,
              }}
              whileHover={{ y: -6 }}
              className={`group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl border p-7 transition-shadow duration-300 ${
                course.featured
                  ? 'border-[#C87D87]/55 bg-gradient-to-br from-[#F0C4CB] via-[#E9BCC3] to-[#DFABB3] shadow-[0_22px_50px_-28px_rgba(45,20,26,0.3)] hover:shadow-[0_28px_56px_-26px_rgba(45,20,26,0.38)]'
                  : 'border-[#D3C3C4]/80 bg-gradient-to-b from-[#FFF5EA] to-[#FBEAD6] hover:shadow-[0_22px_42px_-26px_rgba(45,20,26,0.24)]'
              }`}
            >
              <div className="flex flex-col gap-4">
                <span className="text-xs font-medium tracking-wide text-[#414A2E]">
                  {course.tag}
                </span>

                <h3 className="font-headline text-[28px] font-medium leading-tight text-[#2D141A]">
                  {course.title}
                </h3>

                <div className="flex items-baseline gap-1.5 border-y border-[#D3C3C4]/75 py-3">
                  <span className="font-display text-5xl font-semibold leading-none tracking-tight text-[#2D141A] tabular-nums">
                    {course.price}
                  </span>
                  <span className="text-sm font-medium text-[#414A2E]">
                    {course.currency}
                  </span>
                </div>

                <p className="text-[15px] font-light leading-7 text-[#2D141A]/82 text-pretty">
                  {course.description}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(course.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#414A2E] ${
                  course.featured
                    ? 'bg-[#414A2E] text-[#FBEAD6] hover:bg-[#2D141A]'
                    : 'border border-[#D3C3C4] bg-[#F0C4CB]/85 text-[#2D141A] hover:bg-[#C87D87] hover:border-[#C87D87]'
                }`}
              >
                <span>{course.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
