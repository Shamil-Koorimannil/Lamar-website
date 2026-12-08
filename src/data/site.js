// Single source of truth for business details used across the site, SEO tags and structured data.

export const SITE_URL = 'https://www.lamarhomegallery.com';

export const business = {
  name: 'Lamar Home Gallery',
  legalName: 'Lamar Home Gallery',
  tagline: 'Premium Tiles, Sanitary Ware & Bath Solutions',
  description:
    'Lamar Home Gallery in Tirurkad, Perinthalmanna is a premium tile and sanitary ware showroom offering H & R Johnson tiles, designer wash basins, closets, shower systems, bath tubs and jacuzzis, from budget to luxury, under one roof.',
  phoneDisplay: '+91 96330 01860',
  phoneHref: 'tel:+919633001860',
  whatsappNumber: '919633001860',
  address: {
    street: 'Shop No 234, near Petrol Pump, Tirurkad, Angadipuram',
    locality: 'Perinthalmanna',
    region: 'Kerala',
    postalCode: '679321',
    country: 'IN',
    countryName: 'India',
  },
  geo: { lat: 10.9858471, lng: 76.1866981 },
  rating: { value: 4.8, count: 105 },
  mapsUrl: 'https://share.google/StFZey5CnMYnkNX6k',
  mapsPlaceUrl:
    'https://www.google.com/maps/place/Lamar+Home+Gallery/@10.9858471,76.1866981,17z',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Lamar+Home+Gallery,+Tirurkad,+Perinthalmanna,+Kerala&z=16&output=embed',
  reviewUrl:
    'https://www.google.com/maps/place/Lamar+Home+Gallery/@10.9858471,76.1866981,17z/data=!4m8!3m7!1s0x3ba7cd0cb34d6661:0xe0d694e3305354b5!8m2!3d10.9858471!4d76.1866981!9m1!1b1',
};

export const socials = {
  instagram: 'https://www.instagram.com/lamar_home_gallery/',
  facebook: 'https://www.facebook.com/Lamar-Home-Gallery-107757791619356/',
  whatsapp: `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    'Hi Lamar Home Gallery, I would like to know more about your tiles and sanitary ware.'
  )}`,
};

export const whatsappLink = (message) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

// 0 = Sunday ... 6 = Saturday. Times in 24h local (Asia/Kolkata).
export const hours = [
  { day: 'Monday', short: 'Mo', open: '09:00', close: '19:30' },
  { day: 'Tuesday', short: 'Tu', open: '09:00', close: '19:30' },
  { day: 'Wednesday', short: 'We', open: '09:00', close: '19:30' },
  { day: 'Thursday', short: 'Th', open: '09:00', close: '19:30' },
  { day: 'Friday', short: 'Fr', open: '09:00', close: '19:30' },
  { day: 'Saturday', short: 'Sa', open: '09:00', close: '19:30' },
  { day: 'Sunday', short: 'Su', open: null, close: null },
];

export const hoursSummary = 'Mon – Sat: 9:00 AM – 7:30 PM · Sunday: Holiday';

// Returns { open: boolean, label: string } for the current time in India.
export const getOpenStatus = (now = new Date()) => {
  const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const dayIdx = ist.getDay(); // 0 = Sunday
  const today = hours[(dayIdx + 6) % 7];
  const mins = ist.getHours() * 60 + ist.getMinutes();
  const toMins = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  if (today.open && mins >= toMins(today.open) && mins < toMins(today.close)) {
    return { open: true, label: 'Open now · Closes 7:30 PM' };
  }
  if (today.open && mins < toMins(today.open)) {
    return { open: false, label: 'Closed · Opens 9:00 AM today' };
  }
  if (dayIdx === 0) return { open: false, label: 'Sunday holiday · Opens Monday 9:00 AM' };
  if (dayIdx === 6) return { open: false, label: 'Closed · Opens Monday 9:00 AM' };
  return { open: false, label: 'Closed · Opens 9:00 AM tomorrow' };
};

// Real Google reviews of Lamar Home Gallery (Google Maps listing).
export const reviews = [
  {
    id: 1,
    name: 'Nadiya Salam',
    meta: 'Google review',
    rating: 5,
    text: 'Excellent experience at Lamar Home Gallery, Perinthalmanna, Tirurkad. Very good collection of Johnson tiles and sanitary fittings. Staff was very helpful and explained the quality difference clearly. Pricing is genuine and delivery was on time. Highly recommended for anyone building a new home.',
  },
  {
    id: 2,
    name: 'Jamsheed K T',
    meta: 'Google review',
    rating: 5,
    text: 'Great service and polite behavior! I got the exact model I was looking for. Highly affordable products for common people. Very satisfied.',
  },
  {
    id: 3,
    name: 'Raice George',
    meta: 'Local Guide · Google review',
    rating: 5,
    text: 'Lamar is an excellent place to buy tiles and sanitaryware. They have every option under one roof, from budget range products to premium and luxury. They have a lot of showrooms in Saudi Arabia and this is their first showroom in Kerala. Very big wholesaler.',
  },
];

// Short highlights pulled from the Google review summary.
export const reviewHighlights = [
  'Best collection and quality service in town',
  'Nice behaviour of staff · Collections of Johnson Tiles',
  'Staff was very helpful and explained the quality difference clearly',
];

export const brands = [
  'H & R Johnson',
  'Cera',
  'Kerowhite',
  'American Standard',
  'AGL',
  'Parryware',
  'Italex',
  'Italica',
  'Donato',
  'Rock',
];

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/collections', label: 'Collections' },
  { to: '/showroom', label: 'Showroom' },
  { to: '/contact', label: 'Contact' },
];
