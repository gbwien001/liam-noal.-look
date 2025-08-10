import { Look } from '@/types';

// NOTE: Replace affiliateUrl placeholders with your network deep links (Awin/CJ/Skimlinks/Amazon).
// NOTE: Replace coverImage and product images with **licensed** images of the actual or representative items.
export const looks: Look[] = [
  {
    slug: 'knebworth-96-parka',
    title: 'Knebworth ’96 Parka',
    era: '1996',
    persona: 'liam',
    coverImage: 'https://images.unsplash.com/photo-1520975520117-4bc3f3c4f4f2?q=80&w=1600&auto=format&fit=crop',
    description: 'Iconic fishtail parka, striped knit, desert boots, round sunglasses. Britpop at peak confidence.',
    items: [
      { id: 'liam-parka-1', name: 'Fishtail Parka', brand: 'Inspired', price: 120, currency: 'EUR', retailer: 'Retailer A', image: 'https://picsum.photos/seed/parka/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'liam-knit-1', name: 'Striped Crew Knit', brand: 'Inspired', price: 45, currency: 'EUR', retailer: 'Retailer B', image: 'https://picsum.photos/seed/knit/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'liam-boots-1', name: 'Desert Boots', brand: 'Inspired', price: 95, currency: 'EUR', retailer: 'Retailer C', image: 'https://picsum.photos/seed/boots/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'liam-sunglasses-1', name: 'Round Sunglasses', brand: 'Inspired', price: 25, currency: 'EUR', retailer: 'Retailer D', image: 'https://picsum.photos/seed/sunglasses/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'liam-parka-dup', name: 'Parka (Budget)', brand: 'Vintage', price: 55, currency: 'EUR', retailer: 'Vintage Shop', image: 'https://picsum.photos/seed/parka2/800/600', affiliateUrl: '#', tier: 'budget' }
    ],
    sources: [
      { title: 'Knebworth ’96 outfit reference', url: '#' }
    ]
  },
  {
    slug: 'be-here-now-97-coat',
    title: 'Be Here Now Overcoat',
    era: '1997',
    persona: 'liam',
    coverImage: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=1600&auto=format&fit=crop',
    description: 'Long overcoat, graphic tee, relaxed denim, trainers—attitude first.',
    items: [
      { id: 'overcoat-1', name: 'Long Overcoat', price: 160, currency: 'EUR', retailer: 'Retailer E', image: 'https://picsum.photos/seed/overcoat/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'tee-1', name: 'Graphic Tee', price: 30, currency: 'EUR', retailer: 'Retailer F', image: 'https://picsum.photos/seed/tee/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'denim-1', name: 'Relaxed Denim', price: 60, currency: 'EUR', retailer: 'Retailer G', image: 'https://picsum.photos/seed/denim/800/600', affiliateUrl: '#', tier: 'primary' }
    ],
    sources: [{ title: '1997 era coat reference', url: '#' }]
  },
  {
    slug: 'noel-2005-smart-casual',
    title: 'Noel 2005 Smart‑Casual',
    era: '2005',
    persona: 'noel',
    coverImage: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1600&auto=format&fit=crop',
    description: 'Minimal bomber, tailored jeans, Chelsea boots, square frames—songwriter clean.',
    items: [
      { id: 'noel-bomber-1', name: 'Minimal Bomber', price: 110, currency: 'EUR', image: 'https://picsum.photos/seed/bomber/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'noel-chelsea-1', name: 'Chelsea Boots', price: 130, currency: 'EUR', image: 'https://picsum.photos/seed/chelsea/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'noel-frames-1', name: 'Square Sunglasses', price: 35, currency: 'EUR', image: 'https://picsum.photos/seed/square/800/600', affiliateUrl: '#', tier: 'primary' }
    ],
    sources: [{ title: '2005 appearances reference', url: '#' }]
  },
  {
    slug: 'supersonic-94-anorak',
    title: 'Supersonic ’94 Anorak',
    era: '1994',
    persona: 'liam',
    coverImage: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1600&auto=format&fit=crop',
    description: 'Half‑zip anorak, tapered jeans, retro trainers, bucket hat for the early days vibe.',
    items: [
      { id: 'anorak-1', name: 'Half‑zip Anorak', price: 85, currency: 'EUR', image: 'https://picsum.photos/seed/anorak/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'retro-trainers-1', name: 'Retro Trainers', price: 70, currency: 'EUR', image: 'https://picsum.photos/seed/trainers/800/600', affiliateUrl: '#', tier: 'primary' }
    ]
  },
  {
    slug: 'acoustic-noel-2000',
    title: 'Acoustic Noel 2000',
    era: '2000',
    persona: 'noel',
    coverImage: 'https://images.unsplash.com/photo-1455098934982-64c622c5e066?q=80&w=1600&auto=format&fit=crop',
    description: 'Cardigan over tee, slim denim, Wallabees—unplugged session energy.',
    items: [
      { id: 'cardigan-1', name: 'Soft Cardigan', price: 75, currency: 'EUR', image: 'https://picsum.photos/seed/cardigan/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'wallabee-1', name: 'Wallabee‑style Shoes', price: 120, currency: 'EUR', image: 'https://picsum.photos/seed/wallabee/800/600', affiliateUrl: '#', tier: 'primary' }
    ]
  },
  {
    slug: 'hybrid-airport-fit',
    title: 'Hybrid Airport Fit',
    era: 'Mixed',
    persona: 'hybrid',
    coverImage: 'https://images.unsplash.com/photo-1520975520117-4bc3f3c4f4f2?q=80&w=1600&auto=format&fit=crop',
    description: 'Parka + knit + comfy trainers + round frames; practical and unmistakably Britpop.',
    items: [
      { id: 'hy-parka-1', name: 'Lightweight Parka', price: 99, currency: 'EUR', image: 'https://picsum.photos/seed/parka3/800/600', affiliateUrl: '#', tier: 'primary' },
      { id: 'hy-trainers-1', name: 'Comfy Trainers', price: 65, currency: 'EUR', image: 'https://picsum.photos/seed/trainers2/800/600', affiliateUrl: '#', tier: 'primary' }
    ]
  }
];
