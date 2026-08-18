import { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'chairs',
    name: 'Chairs',
    slug: 'chairs',
    itemCount: 1500,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80',
    description: 'Ergonomic office seating, lounge recliners, bentwood dining chairs, and velvet accent pieces.',
    subCategories: ['Gaming Chair', 'Lounge Chair', 'Folding Chair', 'Dining Chair', 'Office Chair', 'Armchair', 'Bar Stool', 'Club Chair']
  },
  {
    id: 'sofa',
    name: 'Sofa',
    slug: 'sofa',
    itemCount: 750,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    description: 'Plush modular sectionals, curved bouclé sofas, loveseats, and convertible sofa beds.',
    subCategories: ['Reception Sofa', 'Sectional Sofa', 'Armless Sofa', 'Curved Sofa', 'Lounge Sofa', 'Mid-century', 'Rolled Arm']
  },
  {
    id: 'lighting',
    name: 'Lighting',
    slug: 'lighting',
    itemCount: 450,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
    description: 'Architectural pendants, warm ceramic table lamps, brass floor lamps, and smart ambient fixtures.',
    subCategories: ['Table Lights', 'Floor Lights', 'Ceiling Lights', 'Wall Lights', 'Overhead Lighting', 'Task Lighting', 'Architectural Lighting']
  },
  {
    id: 'tables',
    name: 'Tables',
    slug: 'tables',
    itemCount: 890,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    description: 'Handcrafted solid oak dining tables, marble coffee tables, nesting side tables, and desks.',
    subCategories: ['Dining Tables', 'Coffee Tables', 'Side Tables', 'Console Tables', 'Desks', 'Outdoor Tables']
  },
  {
    id: 'beds',
    name: 'Beds',
    slug: 'beds',
    itemCount: 380,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description: 'Minimalist platform bed frames, upholstered headboards, storage beds, and nightstands.',
    subCategories: ['King Beds', 'Queen Beds', 'Storage Beds', 'Upholstered Beds', 'Daybeds', 'Nightstands']
  },
  {
    id: 'outdoor',
    name: 'Outdoor Furniture',
    slug: 'outdoor',
    itemCount: 290,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    description: 'Weather-resistant Grade-A teak lounge chairs, outdoor dining sets, daybeds, and sun umbrellas.',
    subCategories: ['Patio Sets', 'Outdoor Sofas', 'Dining Sets', 'Lounge Chairs', 'Outdoor Tables', 'Hammocks', 'Umbrellas']
  },
  {
    id: 'office',
    name: 'Office Furniture',
    slug: 'office',
    itemCount: 620,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80',
    description: 'Executive workstations, ergonomic mesh chairs, filing cabinets, and conference tables.',
    subCategories: ['Desks', 'Office Chairs', 'Bookcases', 'Office Storage', 'Cubicles', 'Filing Cabinets']
  },
  {
    id: 'storage',
    name: 'Storage',
    slug: 'storage',
    itemCount: 340,
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=800&q=80',
    description: 'Credenzas, solid wood nightstands, modular shelving units, and wardrobe systems.',
    subCategories: ['Nightstands', 'Sideboards', 'Shelving Units', 'Dressers', 'Wardrobes']
  },
  {
    id: 'dining',
    name: 'Dining Furniture',
    slug: 'dining',
    itemCount: 510,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    description: 'Complete dining sets, bar stools, extendable dining tables, and bar carts.',
    subCategories: ['Dining Tables', 'Dining Chairs', 'Bar Stools', 'Sideboards', 'Bar Carts']
  }
];
