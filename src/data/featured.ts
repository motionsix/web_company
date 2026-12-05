import { clients } from './portfolios';
import type { ClientData, PortfolioItem } from './portfolios';

export type WorkCategory = 'event' | 'exhibition' | 'tech';

export interface FeaturedWork {
  id: string;
  focus?: string;
  kind: string;
  category: WorkCategory;
  client: ClientData;
  item: PortfolioItem;
}

interface FeaturedConfig {
  /** Folder name in src/assets/portfolios/ */
  id: string;
  /** Title (EN) of the portfolio item in portfolios.ts */
  title: string;
  /** Cover photo: 1 = first image in the folder */
  cover: number;
  /** Part of the cover to keep when it is cropped (CSS object-position). */
  focus?: string;
  kind: string;
  category: WorkCategory;
}

// Display order. Covers are cropped to 16:9, so landscape photos work best.
// For a tall photo, set `focus`.
const config: FeaturedConfig[] = [
  { id: 'gistda_01', title: 'GISTDA Interactive Exhibition', cover: 4, kind: 'Interactive Exhibition', category: 'exhibition' },
  { id: 'real_bangkok_energy_01', title: 'Real Bangkok Energy 2026', cover: 5, focus: '50% 66%', kind: 'Running Game', category: 'event' },
  { id: 'cpf_foodiversity_01', title: 'CPF SX 2026 — The Journey Foodiversity', cover: 3, kind: 'Immersive Exhibition', category: 'exhibition' },
  { id: 'cp_lifeexpo_01', title: 'CP Life Expo 2026 — Real Food Beyond Protein', cover: 2, kind: 'Interactive Exhibition', category: 'exhibition' },
  { id: 'true_digital_park_01', title: 'Interactive Floor & Curved LED', cover: 1, kind: 'Interactive Floor', category: 'exhibition' },
  { id: 'worldbank_loykrathong_01', title: 'Digital Loy Krathong & Sky Lantern', cover: 7, kind: 'Interactive Display', category: 'event' },
  { id: 'makro_02', title: 'Makro Wholesale Market 16 — Reunion', cover: 3, focus: '50% 62%', kind: 'Interactive Display', category: 'event' },
  { id: 'the_mall_photo_booth_01', title: 'Interactive Photo Booth', cover: 2, focus: '50% 42%', kind: 'Photo Booth', category: 'event' },
  { id: 'cpf_01', title: 'CPF SX Sustainability Expo 2025 Booth', cover: 9, kind: 'Interactive Exhibition', category: 'exhibition' },
  { id: 'huawei_cmo_01', title: 'Huawei Experience 2026', cover: 7, kind: 'Interactive Exhibition', category: 'exhibition' },
  { id: 'pttep_greeting_wall_01', title: 'PTTEP CEO Handover — Interactive Greeting Wall', cover: 1, kind: 'Live Message Wall', category: 'event' },
  { id: 'maybelline_teddy_land_01', title: 'Maybelline x TikTok Shop — Teddy Land', cover: 4, kind: 'Photo Booth', category: 'event' },
  { id: 'world_soil_day_01', title: 'World Soil Day Exhibition', cover: 1, kind: 'Touch Table & Game', category: 'exhibition' },
  { id: 'egat_learning_center_01', title: 'EGAT Learning Center', cover: 1, kind: '3D Coloring', category: 'exhibition' },
  { id: 'makro_horeca_01', title: 'Makro HoReCa 19 — Registration & Lucky Draw', cover: 2, kind: 'Event Registration', category: 'event' },
  { id: 'makro_01', title: 'Makro Wholesale On Tour — Reunion 2025 (Vol. 16)', cover: 2, kind: 'POS Mini Game', category: 'event' },
  { id: 'ttb_butterfly_ar_01', title: 'Fly High — Butterfly WebAR', cover: 1, kind: 'WebAR', category: 'tech' },
  { id: 'siriraj_tracking_01', title: 'Physical Therapy Tracking', cover: 1, kind: 'Motion Tracking', category: 'tech' },
  { id: 'tcc_muay_thai_vr_01', title: 'Muay Thai VR', cover: 1, kind: 'VR Game', category: 'tech' },
  { id: 'nt_one_ai_01', title: 'NT Digital Showcase — ONE NT ONE AI', cover: 1, kind: 'Interactive Touchscreen', category: 'exhibition' },
  { id: 'unicharm_green_level_01', title: 'Find Your Green Level', cover: 1, kind: 'Mobile Quiz', category: 'tech' },
  { id: 'fanta_halloween_01', title: 'Fanta Halloween Wish Wall', cover: 1, kind: 'Live Wish Wall', category: 'event' },
  { id: 'makro_trends_square_01', title: 'Makro Wholesale Market 16 — Trends Square', cover: 1, kind: 'Photo App', category: 'event' },
  { id: 'pttep_adipec_01', title: 'PTTEP at ADIPEC 2026', cover: 1, kind: 'Interactive Touchscreen', category: 'exhibition' },
  { id: 'cpf_bubble_wall_01', title: 'CPF Partner Day 2026 — Bubble Wall', cover: 1, kind: 'Live Message Wall', category: 'event' },
  { id: 'cmo_khanom_01', title: 'Khanom Exhibition — Tomorrow Mission', cover: 2, kind: 'Touch Game', category: 'exhibition' },
];

function resolve(entry: FeaturedConfig) {
  for (const client of clients) {
    const item = client.portfolio.find((p) => p.title.en === entry.title);
    const image = item?.images[entry.cover - 1] ?? item?.images[0];
    if (item && image) return { client, item, image };
  }
  return null;
}

export const featuredWorks: FeaturedWork[] = config.flatMap((entry) => {
  const found = resolve(entry);
  return found
    ? [{ id: entry.id, focus: entry.focus, kind: entry.kind, category: entry.category, client: found.client, item: found.item }]
    : [];
});

/** Cover photo for each work. Read at build time by index.astro. */
export function getCoverImages() {
  return config.flatMap((entry) => {
    const found = resolve(entry);
    return found ? [{ id: entry.id, image: found.image }] : [];
  });
}

/** Every photo shown in a project gallery. */
export function getGalleryImages() {
  return clients.flatMap((client) => client.portfolio.flatMap((item) => item.images));
}

/** Hero slideshow: large, dark, landscape photos. Images are 1-based. */
export const heroSlides = [
  { id: 'cpf_01', image: 9 },
  { id: 'gistda_01', image: 18 },
  { id: 'huawei_cmo_01', image: 7 },
  { id: 'gistda_01', image: 4 },
] as const;

export function getHeroImages() {
  return heroSlides.flatMap((slide) => {
    const work = featuredWorks.find((w) => w.id === slide.id);
    const image = work?.item.images[slide.image - 1];
    return work && image ? [{ image, label: work.item.title }] : [];
  });
}
