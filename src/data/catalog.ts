export type ProductCategory = 'Outerwear' | 'Tailoring' | 'Knitwear' | 'Leather & Footwear';

export interface SizeOption {
  label: string;
  available: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  subtitle: string;
  price: number;
  colorName: string;
  colorHex: string;
  image: string;
  secondaryImage?: string;
  description: string;
  composition: string;
  care: string;
  origin: string;
  sizes: SizeOption[];
  availabilityNote?: string;
  boutiqueStock: string[];
}

export interface LookbookPlate {
  id: string;
  chapter: string;
  title: string;
  caption: string;
  notes: string;
  image: string;
  aspect: 'landscape' | 'portrait';
  featuredProductIds: string[];
}

export interface BoutiqueLocation {
  id: string;
  city: string;
  district: string;
  address: string;
  distance: string;
  hours: string;
  phone: string;
  services: string[];
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_atelier_coat_1795441565698.jpg',
  alt: 'Model wearing camel double-faced cashmere overcoat inside a sunlit travertine gallery',
};

export const BOUTIQUE_HERO_IMAGE = '/src/assets/images/boutique_flagship_interior_1795441565293.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'belted-cashmere-overcoat',
    name: 'Saint-Honoré Belted Overcoat',
    category: 'Outerwear',
    subtitle: 'Double-Faced Sand Cashmere',
    price: 3850,
    colorName: 'Warm Sand',
    colorHex: '#C7B095',
    image: '/src/assets/images/product_cashmere_overcoat_1795441565016.jpg',
    secondaryImage: '/src/assets/images/hero_atelier_coat_1795441565698.jpg',
    description:
      'Constructed entirely by hand from unlined double-faced Mongolian cashmere. Designed with a soft architectural shoulder, peak lapel, and detachable self-tie belt for fluid drape.',
    composition: '100% Grade-A Inner Mongolian Cashmere (720 gsm)',
    care: 'Specialist dry clean only. Store on broad cedar hanger away from direct light.',
    origin: 'Cut and hand-felled in Paris',
    sizes: [
      { label: '34', available: true },
      { label: '36', available: true },
      { label: '38', available: true },
      { label: '40', available: false },
      { label: '42', available: true },
    ],
    availabilityNote: 'Atelier Edition',
    boutiqueStock: ['Paris — Rue Saint-Honoré', 'Milan — Via Brera', 'New York — Mercer Street'],
  },
  {
    id: 'sculpted-calfskin-tote',
    name: 'L’Atelier Architectural Tote',
    category: 'Leather & Footwear',
    subtitle: 'Matte Full-Grain Calfskin',
    price: 2290,
    colorName: 'Pitch Noir',
    colorHex: '#181818',
    image: '/src/assets/images/product_sculpted_tote_1795441565138.jpg',
    description:
      'Structured everyday carry sculpted from vegetable-tanned Italian box calfskin with tonal suede lining, concealed magnetic closure, and gusseted side panels.',
    composition: '100% Full-Grain Box Calfskin, Lambskin Suede Interior',
    care: 'Wipe gently with an untreated cotton cloth. Store stuffed in archival dust bag.',
    origin: 'Handcrafted in Florence, Italy',
    sizes: [
      { label: 'OS', available: true },
    ],
    boutiqueStock: ['Paris — Rue Saint-Honoré', 'London — Mount Street', 'Tokyo — Minami-Aoyama'],
  },
  {
    id: 'heavyweight-merino-turtleneck',
    name: 'Oatmeal Ribbed Merino Knit',
    category: 'Knitwear',
    subtitle: '5-Gauge Undyed Merino Wool',
    price: 940,
    colorName: 'Ecru Melange',
    colorHex: '#DCD3C5',
    image: '/src/assets/images/product_merino_knit_1795441565488.jpg',
    description:
      'Spun from undyed New Zealand merino fibers in a dense fisherman rib stitch. Features a relaxed saddle shoulder and generous folded neck that holds sculptural volume.',
    composition: '100% Undyed Extra-Fine Merino Wool',
    care: 'Hand wash cold with neutral wool soap; dry flat on a cotton towel.',
    origin: 'Knitted in Hawick, Scotland',
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: true },
      { label: 'XL', available: false },
    ],
    boutiqueStock: ['Paris — Rue Saint-Honoré', 'Antwerp — Lombardenvest', 'New York — Mercer Street'],
  },
  {
    id: 'pleated-wool-silk-trousers',
    name: 'Mercer Pleated Wide Trousers',
    category: 'Tailoring',
    subtitle: 'Charcoal Virgin Wool & Mulberry Silk',
    price: 1180,
    colorName: 'Charcoal Slate',
    colorHex: '#353739',
    image: '/src/assets/images/product_silk_trouser_1795441563728.jpg',
    secondaryImage: '/src/assets/images/lookbook_draped_silhouette_1795441563471.jpg',
    description:
      'High-waisted tailored trousers cut with deep double front pleats and a sweeping straight leg. Woven in Biella from a crisp virgin wool and silk barathea blend.',
    composition: '78% Virgin Wool, 22% Mulberry Silk; Cupro Half-Lining',
    care: 'Steam lightly or specialist dry clean.',
    origin: 'Tailored in Northern Italy',
    sizes: [
      { label: '34', available: false },
      { label: '36', available: true },
      { label: '38', available: true },
      { label: '40', available: true },
      { label: '42', available: true },
    ],
    boutiqueStock: ['Paris — Rue Saint-Honoré', 'Milan — Via Brera', 'London — Mount Street'],
  },
  {
    id: 'square-toe-calfskin-boot',
    name: 'Aoyama Square-Toe Ankle Boot',
    category: 'Leather & Footwear',
    subtitle: 'Supple Glazed Calfskin',
    price: 1390,
    colorName: 'Noir',
    colorHex: '#111111',
    image: '/src/assets/images/product_ankle_boot_1795441565301.jpg',
    description:
      'Minimalist ankle boot set on a stacked 30mm leather heel with a softly squared architectural toe, concealed interior side zip, and Blake-stitched leather sole.',
    composition: '100% Calfskin Upper & Lining; Oak-Bark Tanned Sole',
    care: 'Condition periodically with neutral wax cream; insert cedar shoe trees after wear.',
    origin: 'Lasted in Veneto, Italy',
    sizes: [
      { label: '36', available: true },
      { label: '37', available: true },
      { label: '38', available: false },
      { label: '39', available: true },
      { label: '40', available: true },
      { label: '41', available: true },
    ],
    availabilityNote: 'Limited Run',
    boutiqueStock: ['Paris — Rue Saint-Honoré', 'Tokyo — Minami-Aoyama', 'New York — Mercer Street'],
  },
  {
    id: 'virgin-wool-atelier-blazer',
    name: 'Brera Double-Breasted Blazer',
    category: 'Tailoring',
    subtitle: 'Structured Charcoal Barathea',
    price: 2150,
    colorName: 'Deep Charcoal',
    colorHex: '#2C2D2E',
    image: '/src/assets/images/lookbook_draped_silhouette_1795441563471.jpg',
    description:
      'Relaxed double-breasted jacket anchored by natural horn buttons, subtle waist suppression, and soft canvas chest construction that molds effortlessly over knitwear.',
    composition: '100% Virgin Wool Barathea; 100% Bemberg Cupro Lining',
    care: 'Brush lightly after wear; specialist dry clean only.',
    origin: 'Tailored in Milan, Italy',
    sizes: [
      { label: '34', available: true },
      { label: '36', available: true },
      { label: '38', available: true },
      { label: '40', available: true },
      { label: '42', available: false },
    ],
    boutiqueStock: ['Milan — Via Brera', 'Paris — Rue Saint-Honoré', 'Antwerp — Lombardenvest'],
  },
];

export const LOOKBOOK_PLATES: LookbookPlate[] = [
  {
    id: 'plate-01',
    chapter: 'Plate 01',
    title: 'Monolithic Cashmere & Travertine Light',
    caption: 'Autumn / Winter — Study in Unlined Volume',
    notes:
      'Exploring weightlessness across cold-weather proportions. Each coat requires 24 hours of hand-felled seam finishing so interior surfaces remain indistinguishable from the exterior.',
    image: '/src/assets/images/hero_atelier_coat_1795441565698.jpg',
    aspect: 'landscape',
    featuredProductIds: ['belted-cashmere-overcoat', 'heavyweight-merino-turtleneck'],
  },
  {
    id: 'plate-02',
    chapter: 'Plate 02',
    title: 'Charcoal Barathea & Fluid Drape',
    caption: 'Look 04 — Tailored Suiting in Natural Plaster Light',
    notes:
      'Sharp lapel geometry softened by unpadded shoulders and deep-pleated trousers. Styled in monochrome charcoal layers over fine-gauge merino.',
    image: '/src/assets/images/lookbook_draped_silhouette_1795441563471.jpg',
    aspect: 'portrait',
    featuredProductIds: ['virgin-wool-atelier-blazer', 'pleated-wool-silk-trousers'],
  },
  {
    id: 'plate-03',
    chapter: 'Plate 03',
    title: 'Architectural Leather Objects',
    caption: 'Objects — Vegetable-Tanned Box Calfskin',
    notes:
      'Devoid of external hardware logos, silhouette permanence is achieved solely through double-edge painted seams and thick vegetable-tanned Italian hides.',
    image: '/src/assets/images/product_sculpted_tote_1795441565138.jpg',
    aspect: 'portrait',
    featuredProductIds: ['sculpted-calfskin-tote', 'square-toe-calfskin-boot'],
  },
];

export const BOUTIQUES: BoutiqueLocation[] = [
  {
    id: 'paris-saint-honore',
    city: 'Paris',
    district: '1er Arrondissement',
    address: '214 Rue Saint-Honoré, 75001 Paris',
    distance: '1.2 km',
    hours: 'Mon – Sat · 10:30 – 19:00',
    phone: '+33 1 42 68 55 10',
    services: ['Private Salon', 'Made-to-Measure', 'Atelier Alterations'],
  },
  {
    id: 'milan-brera',
    city: 'Milan',
    district: 'Brera Quarter',
    address: 'Via Solferino 18, 20121 Milano',
    distance: '4.8 km',
    hours: 'Tue – Sat · 10:00 – 19:30',
    phone: '+39 02 657 8841',
    services: ['Private Salon', 'Leather Monogramming'],
  },
  {
    id: 'antwerp-lombardenvest',
    city: 'Antwerp',
    district: 'Sint-Andries',
    address: 'Lombardenvest 44, 2000 Antwerpen',
    distance: '312 km',
    hours: 'Tue – Sat · 11:00 – 18:30',
    phone: '+32 3 231 90 14',
    services: ['Archive Viewing', 'Personal Styling'],
  },
  {
    id: 'london-mayfair',
    city: 'London',
    district: 'Mayfair',
    address: '92 Mount Street, London W1K 2TH',
    distance: '344 km',
    hours: 'Mon – Sat · 10:00 – 18:30',
    phone: '+44 20 7499 1120',
    services: ['Private Salon', 'Atelier Alterations'],
  },
  {
    id: 'new-york-soho',
    city: 'New York',
    district: 'SoHo',
    address: '71 Mercer Street, New York, NY 10012',
    distance: '5,834 km',
    hours: 'Daily · 11:00 – 19:00',
    phone: '+1 212 966 4410',
    services: ['Private Salon', 'Made-to-Measure', 'Courier Pickup'],
  },
  {
    id: 'tokyo-aoyama',
    city: 'Tokyo',
    district: 'Minami-Aoyama',
    address: '5-7-21 Minami-Aoyama, Minato-ku, Tokyo',
    distance: '9,712 km',
    hours: 'Daily · 11:00 – 20:00',
    phone: '+81 3 5468 9022',
    services: ['Tea Courtyard', 'Private Salon', 'Leather Care'],
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
