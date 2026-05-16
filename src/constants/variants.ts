export interface DrinkVariant {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  themeColor: string;
  mode: 'dark' | 'light';
  sequencePath: string;
  frameCount: number;
  framePattern: (index: number) => string;
  index: string;
}

export const DRINK_VARIANTS: DrinkVariant[] = [
  {
    id: 'passion-fruit',
    name: 'PASSION',
    subtitle: 'Fruit Soda',
    description: 'Exotic and tropical passion fruit flavors with a smooth, refreshing finish',
    themeColor: '#FF8C00',
    mode: 'dark',
    sequencePath: '/sequence/Passion Fruit/',
    frameCount: 240,
    framePattern: (i) => `frame_${i.toString().padStart(3, '0')}_delay-0.033s.png`,
    index: '01',
  },
  {
    id: 'cherry',
    name: 'CHERRY',
    subtitle: 'Soda',
    description: 'A modern take on a classic soda with the perfect balance of sweet and tart nostalgia',
    themeColor: '#FF4D4D',
    mode: 'dark',
    sequencePath: '/sequence/Passion Fruit/',
    frameCount: 240,
    framePattern: (i) => `frame_${i.toString().padStart(3, '0')}_delay-0.033s.png`,
    index: '02',
  },
  {
    id: 'grape',
    name: 'GRAPE',
    subtitle: 'Soda',
    description: 'A modern functional soda inspired by classic grape flavors with better ingredients',
    themeColor: '#8A2BE2',
    mode: 'dark',
    sequencePath: '/sequence/Passion Fruit/',
    frameCount: 240,
    framePattern: (i) => `frame_${i.toString().padStart(3, '0')}_delay-0.033s.png`,
    index: '03',
  },
  {
    id: 'lemon-ginger',
    name: 'LEMON',
    subtitle: 'Ginger Soda',
    description: 'Bright and refreshing citrus soda with crisp bubbles and natural lemon spark',
    themeColor: '#FFD700',
    mode: 'dark',
    sequencePath: '/sequence/Passion Fruit/',
    frameCount: 240,
    framePattern: (i) => `frame_${i.toString().padStart(3, '0')}_delay-0.033s.png`,
    index: '04',
  },
];
