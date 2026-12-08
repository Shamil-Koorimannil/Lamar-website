import washBasin1 from '../assets/products/wash-basin-1.webp';
import washBasin2 from '../assets/products/wash-basin-2.webp';
import washBasin3 from '../assets/products/wash-basin-3.webp';
import washBasin4 from '../assets/products/wash-basin-4.webp';
import washBasin5 from '../assets/products/wash-basin-5.webp';
import bathTub1 from '../assets/products/bath-tub-1.webp';
import bathTub2 from '../assets/products/bath-tub-2.webp';
import closet1 from '../assets/products/closet-1.webp';
import closet2 from '../assets/products/closet-2.webp';
import jacuzzi1 from '../assets/products/jacuzzi-1.webp';
import jacuzzi2 from '../assets/products/jacuzzi-2.webp';
import kitchen from '../assets/products/kitchen.webp';
import shower from '../assets/products/shower-1.webp';
import tiles from '../assets/products/tiles-1.webp';
import setup1 from '../assets/products/lamar-img-1.webp';
import setup2 from '../assets/products/lamar-img-2.webp';

export const categories = [
  {
    id: 'tiles',
    name: 'Tiles & Surfaces',
    blurb: 'H & R Johnson and premium vitrified, porcelain and large-format slab tiles for floors, walls, kitchens and outdoor spaces.',
  },
  {
    id: 'basins',
    name: 'Wash Basins',
    blurb: 'Table-top, wall-hung, pedestal and designer counter basins in ceramic, stone finish and matte colours.',
  },
  {
    id: 'closets',
    name: 'Closets & WCs',
    blurb: 'Wall-hung, floor-mounted and one-piece closets with soft-close seats and water-saving dual flush.',
  },
  {
    id: 'bath',
    name: 'Showers & Bath',
    blurb: 'Rain showers, shower panels, faucets, mixers and freestanding bath tubs for a spa-like bathroom.',
  },
  {
    id: 'wellness',
    name: 'Jacuzzis & Wellness',
    blurb: 'Whirlpool jacuzzis and wellness systems that turn your bathroom into a private retreat.',
  },
  {
    id: 'spaces',
    name: 'Kitchen & Living',
    blurb: 'Complete room setups that pair surfaces and fittings into one coordinated design.',
  },
];

export const products = [
  { name: 'Premium Floor Tiles', category: 'tiles', image: tiles },
  { name: 'Large-Format Living Slabs', category: 'tiles', image: setup1 },
  { name: 'Marble-Finish Vitrified Tiles', category: 'tiles', image: setup2 },
  { name: 'Elegant Wash Basin', category: 'basins', image: washBasin1 },
  { name: 'Sleek Counter Basin', category: 'basins', image: washBasin2 },
  { name: 'Designer Table-Top Basin', category: 'basins', image: washBasin3 },
  { name: 'Contemporary Basin', category: 'basins', image: washBasin4 },
  { name: 'Statement Vessel Basin', category: 'basins', image: washBasin5 },
  { name: 'Premium Wall-Hung Closet', category: 'closets', image: closet1 },
  { name: 'Modern One-Piece Closet', category: 'closets', image: closet2 },
  { name: 'Modern Shower Panel', category: 'bath', image: shower },
  { name: 'Relaxing Bath Tub', category: 'bath', image: bathTub1 },
  { name: 'Freestanding Bath Tub', category: 'bath', image: bathTub2 },
  { name: 'Luxury Jacuzzi', category: 'wellness', image: jacuzzi1 },
  { name: 'Premium Whirlpool Jacuzzi', category: 'wellness', image: jacuzzi2 },
  { name: 'Designer Kitchen Setup', category: 'spaces', image: kitchen },
];

export const heroImages = { setup1, setup2, kitchen, shower, tiles, jacuzzi1 };
