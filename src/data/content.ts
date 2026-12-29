export const WHATSAPP_BASE = 'https://wa.me/584249480817';
export const INSTAGRAM_URL = 'https://www.instagram.com/antonellapisani2';
export const TIKTOK_URL = 'https://www.tiktok.com/@antonellapisani2';

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

const asset = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const IMAGES = {
  heroPortrait: asset('assets/aistudio/image_1_5dafbb59.png'),
  studioDesk: asset('assets/aistudio/image_2_bbe0bceb.png'),
  contentCreator: asset('assets/aistudio/image_3_3804db72.png'),
  lookBridal: asset('assets/aistudio/SaveClip.App_943061984_18375795202213297_4602252882782370185_n_2ad23e06.jpg'),
  lookQuince: asset('assets/aistudio/image_5_3fb7ce74.png'),
  lookHalloween: asset('assets/aistudio/SaveClip.App_840287410_18368184187213297_7316506065819169230_n__1__fdba7b77.jpg'),
  lookSoftPink: asset('assets/aistudio/image_7_4eca6ae6.png'),
} as const;

export const VIDEOS = {
  sampleReel: asset('assets/aistudio/VIDEO_MUESTRA_9824623d.mp4'),
  makeupTipReel: asset(
    'assets/aistudio/Como_usar_tus_pimple_patches_si_ya_est_s_maquillada_b7800a00.mp4'
  ),
  businessReel: asset('assets/aistudio/TOMAS_FALSAS_dc6ce41b.mp4'),
} as const;

export const NAV_LINKS = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'cursos', label: 'Cursos' },
  { id: 'contenido', label: 'Contenido' },
  { id: 'redes', label: 'Feed' },
] as const;

export const MARQUEE_ITEMS = [
  'Maquillaje de novia',
  '15 Años',
  'Graduaciones',
  'Eventos especiales',
  'Cursos online y presenciales',
  'Contenido UGC & Reels',
  'Promos de temporada',
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  duration: string;
  icon: 'sparkles' | 'heart' | 'graduation' | 'sun';
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'quince',
    index: '01',
    title: '15 Años',
    description:
      'Maquillaje fresco, romántico y resistente para disfrutar tu noche sin retoques constantes.',
    duration: 'Preparación de piel incluida',
    icon: 'sparkles',
    whatsappMessage: 'Hola Antonella, quiero consultar disponibilidad para maquillaje de 15 años.',
  },
  {
    id: 'bodas',
    index: '02',
    title: 'Bodas',
    description:
      'Acabado luminoso a prueba de lágrimas y flashes para novias, damas e invitadas.',
    duration: 'Prueba previa opcional',
    icon: 'heart',
    whatsappMessage: 'Hola Antonella, quiero información sobre maquillaje para bodas.',
  },
  {
    id: 'graduaciones',
    index: '03',
    title: 'Graduaciones',
    description:
      'Glam elegante y definido para destacar en tu ceremonia, sesión de fotos y fiesta.',
    duration: 'Larga duración HD',
    icon: 'graduation',
    whatsappMessage: 'Hola Antonella, quiero agendar maquillaje para mi graduación.',
  },
  {
    id: 'eventos',
    index: '04',
    title: 'Eventos Especiales',
    description:
      'Cenas, sesiones fotográficas, cumpleaños y galas adaptadas a tu vestuario y estilo.',
    duration: 'Diseño personalizado',
    icon: 'sun',
    whatsappMessage: 'Hola Antonella, quiero reservar maquillaje para un evento especial.',
  },
];

export interface PromoItem {
  id: string;
  season: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  tone: 'rose' | 'peach';
}

export const SEASONAL_PROMOS: PromoItem[] = [
  {
    id: 'halloween',
    season: 'Edición Octubre',
    title: 'Promos de Halloween',
    description:
      'Desde glam oscuro con pedrería hasta caracterizaciones creativas y artísticas con tarifas promocionales de temporada.',
    ctaLabel: 'Consultar promo Halloween',
    whatsappMessage: 'Hola Antonella, quiero info de las promos de Halloween',
    tone: 'rose',
  },
  {
    id: 'navidad',
    season: 'Edición Diciembre',
    title: 'Promos de Navidad',
    description:
      'Destellos dorados, labios clásicos y piel radiante con paquetes especiales para tus cenas navideñas y fin de año.',
    ctaLabel: 'Consultar promo Navidad',
    whatsappMessage: 'Hola Antonella, quiero info de las promos de Navidad',
    tone: 'peach',
  },
];

export interface CourseItem {
  id: string;
  tag: string;
  price: string;
  currency: string;
  title: string;
  description: string;
  ctaLabel: string;
  featured?: boolean;
  whatsappMessage: string;
}

export const COURSES: CourseItem[] = [
  {
    id: 'grupal-online',
    tag: 'Grupal Online',
    price: '$1',
    currency: 'USD',
    title: 'Cursos Grupales Online',
    description:
      'Sesiones en vivo por solo $1 dólar para dominar técnicas prácticas de automaquillaje desde cualquier lugar.',
    ctaLabel: 'Reservar cupo',
    featured: true,
    whatsappMessage:
      'Hola Antonella, quiero inscribirme al curso grupal online de 1 dolar',
  },
  {
    id: 'online-personalizado',
    tag: '1 a 1 en vivo',
    price: '$10',
    currency: 'USD',
    title: 'Cursos Online Personalizados',
    description:
      'Clases privadas adaptadas a tu tipo de piel, tus propios productos y los looks que deseas perfeccionar.',
    ctaLabel: 'Solicitar horario',
    whatsappMessage:
      'Hola Antonella, me interesa el curso online personalizado de 10 dolares',
  },
  {
    id: 'presencial-individual',
    tag: 'Presencial',
    price: '$15',
    currency: 'USD',
    title: 'Cursos Presenciales Individuales',
    description:
      'Práctica guiada cara a cara para corregir cada técnica en tiempo real con acompañamiento cercano.',
    ctaLabel: 'Agendar clase',
    whatsappMessage:
      'Hola Antonella, quiero info del curso presencial individual de 15 dolares',
  },
];

export interface GalleryLook {
  id: string;
  title: string;
  category: 'eventos' | 'editorial' | 'glow';
  categoryLabel: string;
  image: string;
  video?: string;
  alt: string;
  caption: string;
  finish: string;
  whatsappMessage: string;
}

export const GALLERY_FILTERS = [
  { id: 'todos', label: 'Todos los looks' },
  { id: 'eventos', label: 'Novias & 15' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'glow', label: 'Soft Glow' },
] as const;

export const GALLERY_LOOKS: GalleryLook[] = [
  {
    id: 'glam-novia',
    title: 'Social Color MakeUp',
    category: 'eventos',
    categoryLabel: 'Social',
    image: IMAGES.lookBridal,
    alt: 'Maquillaje social a color con sombras en tonos rosa y labios glossy por Antonella Pisani',
    caption:
      'Sombras intensas en tonos rosa difuminadas con luz clara en el párpado, mejillas sonrojadas y labios con acabado glossy.',
    finish: 'Color social vibrante',
    whatsappMessage: 'Hola Antonella, me encantó el look Social Color MakeUp y quiero consultar disponibilidad.',
  },
  {
    id: 'quince-glow',
    title: 'Videos Makeup',
    category: 'eventos',
    categoryLabel: 'Makeup',
    image: IMAGES.lookQuince,
    video: VIDEOS.makeupTipReel,
    alt: 'Video corto de tips de maquillaje sobre cómo usar pimple patches cuando ya estás maquillada por Antonella Pisani',
    caption:
      'Tips prácticos y dinámicos en formato vertical: cómo aplicar pimple patches de forma limpia sobre tu maquillaje terminado.',
    finish: 'Video corto sin audio',
    whatsappMessage: 'Hola Antonella, vi tu sección Videos Makeup y quiero consultar información.',
  },
  {
    id: 'editorial-halloween',
    title: 'Halloween MakeUp',
    category: 'editorial',
    categoryLabel: 'Temporada',
    image: IMAGES.lookHalloween,
    alt: 'Maquillaje artístico de Halloween estilo novia de Frankenstein con piel verdosa y costuras por Antonella Pisani',
    caption:
      'Caracterización artística de Halloween con piel en tono verdoso, costuras detalladas y rubor difuminado alrededor de los ojos.',
    finish: 'Caracterización artística',
    whatsappMessage: 'Hola Antonella, quiero consultar por el look Halloween MakeUp.',
  },
  {
    id: 'soft-pink',
    title: 'Videos negocio',
    category: 'glow',
    categoryLabel: 'Negocios',
    image: IMAGES.lookSoftPink,
    video: VIDEOS.businessReel,
    alt: 'Muestra de videos dinámicos y tomas para negocios creados por Antonella Pisani',
    caption:
      'Contenido cercano, divertido y auténtico en formato vertical pensado para conectar con la audiencia de tu negocio o marca.',
    finish: 'Video corto sin audio',
    whatsappMessage: 'Hola Antonella, vi tu sección Videos negocio y quiero cotizar contenido.',
  },
];
