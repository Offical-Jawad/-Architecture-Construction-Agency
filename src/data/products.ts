import { Product } from '../types';

export const products: Product[] = [
  // ==========================================
  // 1. CHAIRS (4 Distinct Items)
  // ==========================================
  {
    id: 'wooden-sofa-chair',
    name: 'Wooden Sofa Chair',
    category: 'Chairs',
    subCategory: 'Armchair',
    price: 80.00,
    oldPrice: 160.00,
    discount: 50,
    rating: 4.9,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Crafted with premium solid oak wood frame and tufted linen upholstery for maximum lounge comfort.',
    detailedDescription: 'The Wooden Sofa Chair offers timeless mid-century aesthetic merged with ultra-resilient cushion foam. Perfect for living rooms, reading corners, and executive suites. Solid hardwood tapered legs ensure sturdy stability for decades.',
    colors: [
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Black', hex: '#111111' }
    ],
    sizes: ['Standard', 'Wide'],
    materials: ['Solid Oak', 'Linen Blend', 'Wood'],
    stock: 24,
    inStock: true,
    sku: 'FRNC-WSC-001',
    tags: ['Chairs', 'Living Room', 'Solid Oak', 'Linen Blend'],
    isFeatured: true,
    isBestSeller: true,
    isFlashSale: true,
    dimensions: '32"W x 34"D x 36"H',
    weight: '18 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'circular-sofa-chair',
    name: 'Circular Papasan Lounge Chair',
    category: 'Chairs',
    subCategory: 'Lounge Chair',
    price: 108.00,
    oldPrice: 120.00,
    discount: 10,
    rating: 5.0,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A cozy round papasan-style chair with natural teak and bentwood base and thick cloud cushion.',
    detailedDescription: 'Envelop yourself in supreme comfort with our iconic Circular Sofa Chair. The durable natural teak and bent beechwood base cradles an ultra-plush circular mattress cushion.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Green', hex: '#163A2B' },
      { name: 'Orange', hex: '#E5A93C' },
      { name: 'White', hex: '#F8F9FA' }
    ],
    sizes: ['42" Diameter'],
    materials: ['Teak', 'Wood', 'Linen Blend'],
    stock: 15,
    inStock: true,
    sku: 'FRNC-CSC-002',
    tags: ['Chairs', 'Lounge', 'Teak', 'Wood'],
    isFeatured: true,
    isLatest: true,
    dimensions: '42"W x 42"D x 35"H',
    weight: '14 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'nordic-boucle-armchair',
    name: 'Nordic Bouclé Accent Chair',
    category: 'Chairs',
    subCategory: 'Accent Chair',
    price: 175.00,
    oldPrice: 220.00,
    discount: 20,
    rating: 4.8,
    reviews: 86,
    image: 'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ultra-soft bouclé fabric textured armchair with gentle curved silhouette and solid wood legs.',
    detailedDescription: 'Elevate your sanctuary with our tactile bouclé accent chair. Crafted with high-grade looped yarn fabric that resists wear and retains its cozy voluminous feel.',
    colors: [
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['Single Seater'],
    materials: ['Bouclé Fabric', 'Wood', 'Solid Oak'],
    stock: 19,
    inStock: true,
    sku: 'FRNC-NBA-003',
    tags: ['Chairs', 'Bouclé Fabric', 'Accent', 'Living Room'],
    isFeatured: true,
    isLatest: true,
    dimensions: '30"W x 31"D x 33"H',
    weight: '16 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'retro-leather-lounge-chair',
    name: 'Retro Saddle Leather Club Chair',
    category: 'Chairs',
    subCategory: 'Club Chair',
    price: 290.00,
    oldPrice: 380.00,
    discount: 23,
    rating: 4.9,
    reviews: 110,
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Supple top-grain saddle leather paired with a reinforced industrial steel base for sleek elegance.',
    detailedDescription: 'Hand-burnished genuine leather that deepens in patina over time. Built around a matte black powder-coated tubular steel frame.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'Red', hex: '#990000' },
      { name: 'Green', hex: '#163A2B' }
    ],
    sizes: ['Standard'],
    materials: ['Leather', 'Steel'],
    stock: 12,
    inStock: true,
    sku: 'FRNC-RLC-004',
    tags: ['Chairs', 'Leather', 'Steel', 'Industrial'],
    isBestSeller: true,
    dimensions: '31"W x 33"D x 34"H',
    weight: '22 kg',
    brand: 'Atelier Furniro'
  },

  // ==========================================
  // 2. SOFA (4 Distinct Items)
  // ==========================================
  {
    id: 'cloud-curved-sofa',
    name: 'Cloud Curved Bouclé Sofa',
    category: 'Sofa',
    subCategory: 'Sectional Sofa',
    price: 580.00,
    oldPrice: 750.00,
    discount: 22,
    rating: 5.0,
    reviews: 74,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Sculptural curved 3-seater sofa wrapped in textured ivory bouclé fabric over solid oak internal framing.',
    detailedDescription: 'A statement centerpiece for luxury modern spaces. Features organic serpentine contours and high-resilience foam layers with down-blend topper.',
    colors: [
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Orange', hex: '#E5A93C' }
    ],
    sizes: ['3-Seater (88")'],
    materials: ['Bouclé Fabric', 'Solid Oak', 'Wood'],
    stock: 8,
    inStock: true,
    sku: 'FRNS-CCS-005',
    tags: ['Sofa', 'Bouclé Fabric', 'Solid Oak', 'Curved'],
    isFeatured: true,
    isDealOfDay: true,
    dimensions: '88"W x 38"D x 32"H',
    weight: '64 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'scandinavian-2seater-sofa',
    name: 'Scandinavian 2-Seater Linen Sofa',
    category: 'Sofa',
    subCategory: 'Loveseat',
    price: 340.00,
    oldPrice: 420.00,
    discount: 19,
    rating: 4.7,
    reviews: 62,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Clean architectural lines with natural linen-blend upholstery and solid oak tapered legs.',
    detailedDescription: 'Perfect for compact living and apartments. Removable machine-washable cushion covers and pocket-coil internal suspension.',
    colors: [
      { name: 'Green', hex: '#163A2B' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['2-Seater (62")'],
    materials: ['Linen Blend', 'Solid Oak', 'Wood'],
    stock: 14,
    inStock: true,
    sku: 'FRNS-S2S-006',
    tags: ['Sofa', 'Linen Blend', 'Solid Oak', 'Scandinavian'],
    isBestSeller: true,
    dimensions: '62"W x 34"D x 33"H',
    weight: '38 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'cognac-leather-daybed',
    name: 'Cognac Leather Studio Daybed',
    category: 'Sofa',
    subCategory: 'Daybed',
    price: 490.00,
    oldPrice: 600.00,
    discount: 18,
    rating: 4.9,
    reviews: 48,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Hand-stitched cognac leather daybed with solid teak wood platform base and bolster pillow.',
    detailedDescription: 'Versatile lounge daybed suitable for reception areas, living galleries, or sunlit reading lofts. Includes matching cylindrical leather head bolster.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'Red', hex: '#990000' },
      { name: 'White', hex: '#F8F9FA' }
    ],
    sizes: ['Full Daybed (76")'],
    materials: ['Leather', 'Teak', 'Wood'],
    stock: 7,
    inStock: true,
    sku: 'FRNS-CLD-007',
    tags: ['Sofa', 'Leather', 'Teak', 'Daybed'],
    isFeatured: true,
    dimensions: '76"W x 32"D x 18"H',
    weight: '44 kg',
    brand: 'Atelier Furniro'
  },
  {
    id: 'minimalist-studio-loveseat',
    name: 'Minimalist Studio Loveseat',
    category: 'Sofa',
    subCategory: 'Loveseat',
    price: 260.00,
    oldPrice: 320.00,
    discount: 18,
    rating: 4.6,
    reviews: 55,
    image: 'https://images.unsplash.com/photo-1512290900672-1f4a9b6c164a?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1512290900672-1f4a9b6c164a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Compact tailored loveseat in warm rust orange and charcoal tones with wood underframe.',
    detailedDescription: 'Built for smart spatial efficiency with high-density polyurethane cushions and durable linen woven texture.',
    colors: [
      { name: 'Orange', hex: '#E5A93C' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Green', hex: '#163A2B' },
      { name: 'Black', hex: '#111111' }
    ],
    sizes: ['2-Seater (54")'],
    materials: ['Linen Blend', 'Wood'],
    stock: 20,
    inStock: true,
    sku: 'FRNS-MSL-008',
    tags: ['Sofa', 'Linen Blend', 'Wood', 'Compact'],
    isLatest: true,
    dimensions: '54"W x 31"D x 30"H',
    weight: '31 kg',
    brand: 'Furniro Studio'
  },

  // ==========================================
  // 3. LIGHTING (4 Distinct Items)
  // ==========================================
  {
    id: 'nordic-dome-pendant-lamp',
    name: 'Nordic Dome Pendant Light',
    category: 'Lighting',
    subCategory: 'Pendant Lamp',
    price: 45.00,
    oldPrice: 70.00,
    discount: 35,
    rating: 4.8,
    reviews: 140,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Matte-finish spun steel dome pendant with solid oak top finial and braided textile cord.',
    detailedDescription: 'Diffuse soft, warm downward illumination over kitchen islands, dining tables, or bedside alcoves. E26/E27 dimmable compatible.',
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Orange', hex: '#E5A93C' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['14" Diameter', '18" Diameter'],
    materials: ['Steel', 'Solid Oak', 'Wood'],
    stock: 50,
    inStock: true,
    sku: 'FRNL-NDP-009',
    tags: ['Lighting', 'Pendant Lamp', 'Steel', 'Solid Oak'],
    isBestSeller: true,
    dimensions: '14"W x 14"D x 11"H',
    weight: '2.5 kg',
    brand: 'Lumen Studio'
  },
  {
    id: 'arch-brass-floor-lamp',
    name: 'Minimalist Arc Floor Lamp',
    category: 'Lighting',
    subCategory: 'Floor Lamp',
    price: 98.00,
    oldPrice: 140.00,
    discount: 30,
    rating: 4.9,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Sweeping cantilevered arch floor lamp with heavy steel base and rotatable dome shade.',
    detailedDescription: 'Cast overhead light directly into your lounge seating without overhead ceiling wiring. Features an integrated foot-step step dimmer switch.',
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Blue', hex: '#1A2B4C' }
    ],
    sizes: ['72" Height'],
    materials: ['Steel'],
    stock: 28,
    inStock: true,
    sku: 'FRNL-AFL-010',
    tags: ['Lighting', 'Floor Lamp', 'Steel', 'Living Room'],
    isFeatured: true,
    dimensions: '42"W x 14"D x 72"H',
    weight: '9 kg',
    brand: 'Lumen Studio'
  },
  {
    id: 'fluted-glass-table-lamp',
    name: 'Fluted Amber Table Lamp',
    category: 'Lighting',
    subCategory: 'Table Lamp',
    price: 38.00,
    oldPrice: 55.00,
    discount: 30,
    rating: 4.7,
    reviews: 82,
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Amber fluted glass cylinder shade anchored by a solid wood pedestal base.',
    detailedDescription: 'Creates an ambient 360-degree candlelight-inspired glow across nightstands, consoles, and desks.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Orange', hex: '#E5A93C' },
      { name: 'Green', hex: '#163A2B' }
    ],
    sizes: ['Medium (12"H)'],
    materials: ['Wood', 'Steel'],
    stock: 45,
    inStock: true,
    sku: 'FRNL-FGL-011',
    tags: ['Lighting', 'Table Lamp', 'Wood', 'Amber'],
    isLatest: true,
    dimensions: '7"W x 7"D x 12"H',
    weight: '1.8 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'artisan-teak-lantern-lamp',
    name: 'Artisan Teak Ambient Lantern',
    category: 'Lighting',
    subCategory: 'Accent Light',
    price: 62.00,
    oldPrice: 85.00,
    discount: 27,
    rating: 4.8,
    reviews: 51,
    image: 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Handcrafted slatted teak wood lantern with satin steel handle and soft LED core.',
    detailedDescription: 'Portable ambiance designed with weather-sealed joinery for both interior bedside tables and sheltered outdoor veranda gatherings.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['15" Height'],
    materials: ['Teak', 'Steel', 'Wood'],
    stock: 22,
    inStock: true,
    sku: 'FRNL-ATL-012',
    tags: ['Lighting', 'Teak', 'Steel', 'Lantern'],
    isFeatured: true,
    dimensions: '8"W x 8"D x 15"H',
    weight: '2.9 kg',
    brand: 'Nordic Craft'
  },

  // ==========================================
  // 4. TABLES (4 Distinct Items)
  // ==========================================
  {
    id: 'solid-oak-coffee-table',
    name: 'Solid Oak Round Coffee Table',
    category: 'Tables',
    subCategory: 'Coffee Table',
    price: 140.00,
    oldPrice: 200.00,
    discount: 30,
    rating: 4.9,
    reviews: 115,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Smooth bevel-edged round coffee table made from FSC-certified white solid oak.',
    detailedDescription: 'Sealed with a matte polyurethane organic coat that guards against hot cups, stains, and scratches while highlighting the natural wood grain.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Black', hex: '#111111' },
      { name: 'Grey', hex: '#8E9297' }
    ],
    sizes: ['36" Diameter'],
    materials: ['Solid Oak', 'Wood'],
    stock: 25,
    inStock: true,
    sku: 'FRNT-OCT-013',
    tags: ['Tables', 'Coffee Table', 'Solid Oak', 'Wood'],
    isBestSeller: true,
    isFlashSale: true,
    dimensions: '36"W x 36"D x 16"H',
    weight: '15 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'industrial-steel-nesting-tables',
    name: 'Industrial Steel Nesting Tables',
    category: 'Tables',
    subCategory: 'Side Table',
    price: 88.00,
    oldPrice: 110.00,
    discount: 20,
    rating: 4.8,
    reviews: 79,
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Set of 2 nesting accent tables featuring powder-coated steel frames and solid wood tops.',
    detailedDescription: 'Smart modular design allows the smaller table to tuck seamlessly underneath the larger piece to maximize floor space.',
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Orange', hex: '#E5A93C' }
    ],
    sizes: ['Set of 2'],
    materials: ['Steel', 'Wood'],
    stock: 30,
    inStock: true,
    sku: 'FRNT-ISN-014',
    tags: ['Tables', 'Side Table', 'Steel', 'Nesting'],
    isLatest: true,
    dimensions: 'Large: 20"W x 20"D x 20"H',
    weight: '8.5 kg',
    brand: 'Atelier Furniro'
  },
  {
    id: 'teak-sculptural-side-table',
    name: 'Sculptural Teak Stump Table',
    category: 'Tables',
    subCategory: 'Accent Table',
    price: 115.00,
    oldPrice: 150.00,
    discount: 23,
    rating: 5.0,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Carved from a single reclaimed root of mature teak wood with polished natural contours.',
    detailedDescription: 'Each stump table is an organic one-of-a-kind sculpture. Kiln-dried to preserve structural integrity without splitting.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Orange', hex: '#E5A93C' },
      { name: 'Black', hex: '#111111' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['Organic (14"-16" Dia)'],
    materials: ['Teak', 'Wood'],
    stock: 11,
    inStock: true,
    sku: 'FRNT-TST-015',
    tags: ['Tables', 'Teak', 'Wood', 'Organic'],
    isFeatured: true,
    dimensions: '16"W x 16"D x 19"H',
    weight: '19 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'nordic-fluted-bedside-table',
    name: 'Nordic Fluted Nightstand',
    category: 'Tables',
    subCategory: 'Nightstand',
    price: 75.00,
    oldPrice: 95.00,
    discount: 21,
    rating: 4.7,
    reviews: 83,
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Fluted wood cylindrical nightstand with a smooth-gliding silent drawer and oak top.',
    detailedDescription: 'Brings refined texture to your bedside. Soft-close undermount drawer slides keep bedtime reading and devices organized.',
    colors: [
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Green', hex: '#163A2B' },
      { name: 'Grey', hex: '#8E9297' }
    ],
    sizes: ['18" Diameter'],
    materials: ['Wood', 'Solid Oak'],
    stock: 27,
    inStock: true,
    sku: 'FRNT-NFN-016',
    tags: ['Tables', 'Nightstand', 'Wood', 'Solid Oak'],
    isBestSeller: true,
    dimensions: '18"W x 18"D x 21"H',
    weight: '11 kg',
    brand: 'Furniro Studio'
  },

  // ==========================================
  // 5. BEDS (4 Distinct Items)
  // ==========================================
  {
    id: 'zenith-upholstered-platform-bed',
    name: 'Zenith Linen Platform Bed',
    category: 'Beds',
    subCategory: 'Platform Bed',
    price: 520.00,
    oldPrice: 650.00,
    discount: 20,
    rating: 4.9,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Low-profile platform bed upholstered in breathable Belgian linen blend with solid oak legs.',
    detailedDescription: 'Solid birch slat system eliminates the need for a bulky box spring. Sturdy central beam support guarantees zero squeaks or shifts.',
    colors: [
      { name: 'Grey', hex: '#8E9297' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Green', hex: '#163A2B' }
    ],
    sizes: ['Queen', 'King'],
    materials: ['Linen Blend', 'Solid Oak', 'Wood'],
    stock: 10,
    inStock: true,
    sku: 'FRNB-ZPB-017',
    tags: ['Beds', 'Platform Bed', 'Linen Blend', 'Solid Oak'],
    isFeatured: true,
    isDealOfDay: true,
    dimensions: '66"W x 86"L x 40"H',
    weight: '58 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'japandi-solid-oak-bed',
    name: 'Japandi Solid Oak Low Bed Frame',
    category: 'Beds',
    subCategory: 'Platform Bed',
    price: 480.00,
    oldPrice: 590.00,
    discount: 18,
    rating: 4.8,
    reviews: 57,
    image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Minimalist Japanese-Scandinavian inspired low platform bed built entirely from solid white oak.',
    detailedDescription: 'Engineered with traditional mortise and tenon wood joinery for enduring strength and serene visual balance.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Black', hex: '#111111' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['Queen', 'King'],
    materials: ['Solid Oak', 'Wood'],
    stock: 6,
    inStock: true,
    sku: 'FRNB-JOB-018',
    tags: ['Beds', 'Solid Oak', 'Wood', 'Japandi'],
    isBestSeller: true,
    dimensions: '64"W x 84"L x 28"H',
    weight: '52 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'boucle-soft-headboard-bed',
    name: 'Bouclé Cloud Cushion Bed',
    category: 'Beds',
    subCategory: 'Upholstered Bed',
    price: 560.00,
    oldPrice: 700.00,
    discount: 20,
    rating: 5.0,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Pillow-soft channel tufted bouclé fabric headboard paired with a sturdy solid wood frame.',
    detailedDescription: 'Creates an inviting, cloud-like aesthetic in the bedroom. Padded with high-density eco-foam for ergonomic late-night reading support.',
    colors: [
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Green', hex: '#163A2B' },
      { name: 'Orange', hex: '#E5A93C' }
    ],
    sizes: ['Queen', 'King'],
    materials: ['Bouclé Fabric', 'Wood', 'Solid Oak'],
    stock: 8,
    inStock: true,
    sku: 'FRNB-BCB-019',
    tags: ['Beds', 'Bouclé Fabric', 'Wood', 'Luxury'],
    isFeatured: true,
    dimensions: '68"W x 88"L x 44"H',
    weight: '62 kg',
    brand: 'Atelier Furniro'
  },
  {
    id: 'modern-canopy-platform-bed',
    name: 'Modern Steel Minimalist Canopy Bed',
    category: 'Beds',
    subCategory: 'Canopy Bed',
    price: 440.00,
    oldPrice: 560.00,
    discount: 21,
    rating: 4.8,
    reviews: 38,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Clean geometric steel canopy frame with engineered oak slat base for high-ceiling bedrooms.',
    detailedDescription: 'Offers airy vertical presence without crowding visual sightlines. Heavy-gauge square tubing with sound-dampening gasket connectors.',
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Brown', hex: '#8B5A2B' }
    ],
    sizes: ['Queen', 'King'],
    materials: ['Steel', 'Wood'],
    stock: 9,
    inStock: true,
    sku: 'FRNB-MSB-020',
    tags: ['Beds', 'Canopy Bed', 'Steel', 'Modern'],
    isLatest: true,
    dimensions: '64"W x 84"L x 78"H',
    weight: '49 kg',
    brand: 'Furniro Studio'
  },

  // ==========================================
  // 6. OFFICE (4 Distinct Items)
  // ==========================================
  {
    id: 'ergopro-executive-mesh-chair',
    name: 'ErgoPro High-Back Mesh Chair',
    category: 'Office',
    subCategory: 'Desk Chair',
    price: 195.00,
    oldPrice: 260.00,
    discount: 25,
    rating: 4.9,
    reviews: 215,
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ergonomic task chair featuring adaptive lumbar support, 4D armrests, and cast steel wheel base.',
    detailedDescription: 'Engineered for intensive 10+ hour workdays with breathable temperature-regulating Korean mesh and class-4 gas lift cylinder.',
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['Ergonomic Universal'],
    materials: ['Steel', 'Wood'],
    stock: 35,
    inStock: true,
    sku: 'FRNO-EOC-021',
    tags: ['Office', 'Desk Chair', 'Steel', 'Ergonomic'],
    isBestSeller: true,
    dimensions: '26"W x 26"D x 48"H',
    weight: '19 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'solid-oak-executive-desk',
    name: 'Solid Oak Studio Work Desk',
    category: 'Office',
    subCategory: 'Desk',
    price: 380.00,
    oldPrice: 480.00,
    discount: 20,
    rating: 4.8,
    reviews: 69,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Expansive 54-inch solid oak desktop supported by matte black powder-coated steel legs.',
    detailedDescription: 'Includes integrated rear cable routing channel, magnetic wire organizer clips, and a slim drawer for stationery and electronics.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Grey', hex: '#8E9297' }
    ],
    sizes: ['54" x 28"'],
    materials: ['Solid Oak', 'Steel', 'Wood'],
    stock: 14,
    inStock: true,
    sku: 'FRNO-SOD-022',
    tags: ['Office', 'Desk', 'Solid Oak', 'Steel'],
    isFeatured: true,
    dimensions: '54"W x 28"D x 30"H',
    weight: '34 kg',
    brand: 'Atelier Furniro'
  },
  {
    id: 'leather-writing-desk-chair',
    name: 'Swivel Saddle Leather Desk Chair',
    category: 'Office',
    subCategory: 'Desk Chair',
    price: 145.00,
    oldPrice: 190.00,
    discount: 24,
    rating: 4.7,
    reviews: 58,
    image: 'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Top-grain leather padded swivel chair with smooth glide casters and height pneumatic lift.',
    detailedDescription: 'Combines mid-century vintage warmth with everyday office utility. Contoured seat bucket cradles your posture.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'Red', hex: '#990000' },
      { name: 'Orange', hex: '#E5A93C' }
    ],
    sizes: ['Standard'],
    materials: ['Leather', 'Steel'],
    stock: 18,
    inStock: true,
    sku: 'FRNO-LDC-023',
    tags: ['Office', 'Desk Chair', 'Leather', 'Steel'],
    isLatest: true,
    dimensions: '24"W x 24"D x 36"H',
    weight: '13 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'minimalist-modular-desk-riser',
    name: 'Minimalist Modular Desk Riser',
    category: 'Office',
    subCategory: 'Accessories',
    price: 48.00,
    oldPrice: 65.00,
    discount: 26,
    rating: 4.8,
    reviews: 134,
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Solid wood dual-monitor shelf riser with steel supports and keyboard stowaway space.',
    detailedDescription: 'Elevates displays to ergonomic eye level while freeing up critical desk surface for notebooks, keyboards, and tablets.',
    colors: [
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Black', hex: '#111111' },
      { name: 'Green', hex: '#163A2B' },
      { name: 'Blue', hex: '#1A2B4C' }
    ],
    sizes: ['42" Wide'],
    materials: ['Wood', 'Steel'],
    stock: 45,
    inStock: true,
    sku: 'FRNO-MDR-024',
    tags: ['Office', 'Desk Riser', 'Wood', 'Steel'],
    isBestSeller: true,
    dimensions: '42"W x 9"D x 4.5"H',
    weight: '4.2 kg',
    brand: 'Furniro Studio'
  },

  // ==========================================
  // 7. OUTDOOR (4 Distinct Items)
  // ==========================================
  {
    id: 'teak-folding-patio-chair',
    name: 'Teak Folding Sun Lounger Chair',
    category: 'Outdoor',
    subCategory: 'Patio Chair',
    price: 125.00,
    oldPrice: 170.00,
    discount: 26,
    rating: 4.9,
    reviews: 77,
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Weather-resistant Grade-A teak folding lounger with quick-dry outdoor cushion.',
    detailedDescription: 'Naturally rich in protective oils that resist rain, sun UV exposure, and moisture. Folds flat effortlessly for seasonal storage.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Green', hex: '#163A2B' },
      { name: 'Orange', hex: '#E5A93C' }
    ],
    sizes: ['Standard Lounger'],
    materials: ['Teak', 'Wood'],
    stock: 22,
    inStock: true,
    sku: 'FRND-TPC-025',
    tags: ['Outdoor', 'Patio Chair', 'Teak', 'Wood'],
    isFeatured: true,
    dimensions: '26"W x 34"D x 32"H',
    weight: '11 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'acapulco-outdoor-armchair',
    name: 'Acapulco Steel Rope Patio Chair',
    category: 'Outdoor',
    subCategory: 'Lounge Chair',
    price: 85.00,
    oldPrice: 110.00,
    discount: 22,
    rating: 4.7,
    reviews: 65,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Modern geometric outdoor chair with UV-resistant woven cord on a sturdy powder-coated steel base.',
    detailedDescription: 'Iconic retro design that allows cool air breezes to circulate during sunny patio afternoons. Rust-inhibiting primer finish.',
    colors: [
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Green', hex: '#163A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['Standard'],
    materials: ['Steel'],
    stock: 30,
    inStock: true,
    sku: 'FRND-APC-026',
    tags: ['Outdoor', 'Patio Chair', 'Steel', 'Acapulco'],
    isLatest: true,
    dimensions: '28"W x 30"D x 34"H',
    weight: '7.8 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'all-weather-teak-bistro-table',
    name: 'All-Weather Teak Bistro Table',
    category: 'Outdoor',
    subCategory: 'Outdoor Table',
    price: 165.00,
    oldPrice: 210.00,
    discount: 21,
    rating: 4.8,
    reviews: 49,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Slatted teak wood circular patio table with corrosion-proof steel pedestal column.',
    detailedDescription: 'Slatted tabletop allows rainwater to drain rapidly without pooling. Weighted steel base prevents tipping in breezy gardens.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Grey', hex: '#8E9297' }
    ],
    sizes: ['32" Diameter'],
    materials: ['Teak', 'Steel', 'Wood'],
    stock: 16,
    inStock: true,
    sku: 'FRND-TBT-027',
    tags: ['Outdoor', 'Bistro Table', 'Teak', 'Steel'],
    isBestSeller: true,
    dimensions: '32"W x 32"D x 29"H',
    weight: '14 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'outdoor-patio-lounge-daybed',
    name: 'All-Weather Outdoor Teak Daybed',
    category: 'Outdoor',
    subCategory: 'Daybed',
    price: 395.00,
    oldPrice: 520.00,
    discount: 24,
    rating: 4.9,
    reviews: 44,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Solid plantation teak outdoor daybed with water-repellent performance linen mattress.',
    detailedDescription: 'Engineered for poolside retreats and covered garden terraces. Resistant to humidity, marine salt air, and direct sunlight.',
    colors: [
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Green', hex: '#163A2B' }
    ],
    sizes: ['74" Length'],
    materials: ['Teak', 'Linen Blend', 'Steel'],
    stock: 10,
    inStock: true,
    sku: 'FRND-ODD-028',
    tags: ['Outdoor', 'Daybed', 'Teak', 'Linen Blend'],
    isFeatured: true,
    dimensions: '74"W x 30"D x 24"H',
    weight: '36 kg',
    brand: 'Nordic Craft'
  },

  // ==========================================
  // 8. STORAGE (4 Distinct Items)
  // ==========================================
  {
    id: 'minimalist-credenza-sideboard',
    name: 'Minimalist 3-Door Solid Oak Credenza',
    category: 'Storage',
    subCategory: 'Sideboard',
    price: 390.00,
    oldPrice: 490.00,
    discount: 20,
    rating: 4.9,
    reviews: 73,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Clean Scandinavian sideboard with push-to-open doors, adjustable internal shelving, and solid oak construction.',
    detailedDescription: 'Ideal for dining room tableware, living room media consoles, or bedroom storage. Features soft-damped hinges and cord cutouts.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Blue', hex: '#1A2B4C' }
    ],
    sizes: ['60" Wide'],
    materials: ['Solid Oak', 'Wood'],
    stock: 9,
    inStock: true,
    sku: 'FRNG-MDC-029',
    tags: ['Storage', 'Credenza', 'Solid Oak', 'Wood'],
    isFeatured: true,
    isFlashSale: true,
    dimensions: '60"W x 18"D x 30"H',
    weight: '48 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'fluted-wooden-shoe-cabinet',
    name: 'Fluted Wooden Entryway Cabinet',
    category: 'Storage',
    subCategory: 'Cabinet',
    price: 185.00,
    oldPrice: 240.00,
    discount: 23,
    rating: 4.8,
    reviews: 61,
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Space-saving fluted entryway cabinet with 2 pull-down compartments and steel legs.',
    detailedDescription: 'Holds up to 12 pairs of shoes in a slim 10-inch profile. The top oak shelf serves as a key and mail drop zone.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Orange', hex: '#E5A93C' }
    ],
    sizes: ['32"W x 10"D'],
    materials: ['Wood', 'Steel', 'Solid Oak'],
    stock: 21,
    inStock: true,
    sku: 'FRNG-FWC-030',
    tags: ['Storage', 'Entryway', 'Wood', 'Steel'],
    isBestSeller: true,
    dimensions: '32"W x 10"D x 42"H',
    weight: '23 kg',
    brand: 'Atelier Furniro'
  },
  {
    id: 'steel-wire-cube-storage',
    name: 'Modular Steel Wire Shelving Unit',
    category: 'Storage',
    subCategory: 'Bookshelf',
    price: 65.00,
    oldPrice: 90.00,
    discount: 28,
    rating: 4.7,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Industrial modular 6-cube steel wire grid shelving unit with reinforced connectors.',
    detailedDescription: 'Lightweight, versatile, and high-load capacity storage for books, potted plants, storage baskets, and folded garments.',
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Red', hex: '#990000' },
      { name: 'Green', hex: '#163A2B' }
    ],
    sizes: ['6 Cube Unit'],
    materials: ['Steel'],
    stock: 40,
    inStock: true,
    sku: 'FRNG-SWS-031',
    tags: ['Storage', 'Shelving', 'Steel', 'Industrial'],
    isLatest: true,
    dimensions: '36"W x 12"D x 36"H',
    weight: '6.5 kg',
    brand: 'Furniro Studio'
  },
  {
    id: 'modern-tall-bookshelf',
    name: 'Modern 5-Tier Tall Open Bookshelf',
    category: 'Storage',
    subCategory: 'Bookshelf',
    price: 210.00,
    oldPrice: 280.00,
    discount: 25,
    rating: 4.9,
    reviews: 82,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Architectural 5-tier open étagère bookcase combining solid oak timber shelves with matte black steel uprights.',
    detailedDescription: 'Provides expansive vertical display for art objects, vinyl collections, and books. Wall safety anchor bracket included.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Grey', hex: '#8E9297' }
    ],
    sizes: ['72" Height'],
    materials: ['Solid Oak', 'Steel', 'Wood'],
    stock: 15,
    inStock: true,
    sku: 'FRNG-MTB-032',
    tags: ['Storage', 'Bookshelf', 'Solid Oak', 'Steel'],
    isFeatured: true,
    dimensions: '34"W x 14"D x 72"H',
    weight: '29 kg',
    brand: 'Atelier Furniro'
  },

  // ==========================================
  // 9. DINING (4 Distinct Items)
  // ==========================================
  {
    id: 'scandinavian-solid-oak-dining-table',
    name: 'Scandinavian Solid Oak Dining Table',
    category: 'Dining',
    subCategory: 'Dining Table',
    price: 460.00,
    oldPrice: 580.00,
    discount: 21,
    rating: 4.9,
    reviews: 91,
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Generous 6-seater dining table crafted from solid European oak with softened chamfered edges.',
    detailedDescription: 'Comfortably accommodates 6 to 8 people for family dinners and festive gatherings. Finished in clear zero-VOC organic oil.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Black', hex: '#111111' },
      { name: 'Grey', hex: '#8E9297' }
    ],
    sizes: ['72" x 36" (6-Seater)'],
    materials: ['Solid Oak', 'Wood'],
    stock: 12,
    inStock: true,
    sku: 'FRND-SDT-033',
    tags: ['Dining', 'Dining Table', 'Solid Oak', 'Wood'],
    isFeatured: true,
    isDealOfDay: true,
    dimensions: '72"W x 36"D x 30"H',
    weight: '46 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'leather-upholstered-dining-chair',
    name: 'Saddle Leather Dining Chair',
    category: 'Dining',
    subCategory: 'Dining Chair',
    price: 95.00,
    oldPrice: 125.00,
    discount: 24,
    rating: 4.8,
    reviews: 84,
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ergonomic dining chair upholstered in durable saddle leather on slender steel legs.',
    detailedDescription: 'Wipes clean effortlessly while offering comfortable ergonomic back support throughout long dinner conversations.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'Green', hex: '#163A2B' },
      { name: 'Red', hex: '#990000' }
    ],
    sizes: ['Standard Dining'],
    materials: ['Leather', 'Steel'],
    stock: 36,
    inStock: true,
    sku: 'FRND-LDC-034',
    tags: ['Dining', 'Dining Chair', 'Leather', 'Steel'],
    isBestSeller: true,
    dimensions: '20"W x 22"D x 33"H',
    weight: '6.4 kg',
    brand: 'Atelier Furniro'
  },
  {
    id: 'teak-slat-dining-bench',
    name: 'Teak Slat Dining Bench',
    category: 'Dining',
    subCategory: 'Dining Bench',
    price: 150.00,
    oldPrice: 195.00,
    discount: 23,
    rating: 4.8,
    reviews: 52,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Solid teak slatted bench suitable for dining tables, entryways, or hallway alcoves.',
    detailedDescription: 'Accommodates 3 adults with ease. Beveled slat spacing and reinforced cross-bracing provide superior stability and modern character.',
    colors: [
      { name: 'Brown', hex: '#8B5A2B' },
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Orange', hex: '#E5A93C' }
    ],
    sizes: ['54" Long'],
    materials: ['Teak', 'Wood'],
    stock: 17,
    inStock: true,
    sku: 'FRND-TSB-035',
    tags: ['Dining', 'Dining Bench', 'Teak', 'Wood'],
    isLatest: true,
    dimensions: '54"W x 15"D x 18"H',
    weight: '16 kg',
    brand: 'Nordic Craft'
  },
  {
    id: 'boucle-dining-armchair',
    name: 'Modern Bouclé Padded Dining Chair',
    category: 'Dining',
    subCategory: 'Dining Chair',
    price: 110.00,
    oldPrice: 145.00,
    discount: 24,
    rating: 4.9,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Plush curved dining chair enveloped in soft cream bouclé with matte black steel tapered legs.',
    detailedDescription: 'Provides dining room luxury and cocooning ergonomic back support for leisurely dinner conversations.',
    colors: [
      { name: 'White', hex: '#F8F9FA' },
      { name: 'Grey', hex: '#8E9297' },
      { name: 'Blue', hex: '#1A2B4C' },
      { name: 'Green', hex: '#163A2B' }
    ],
    sizes: ['Standard Dining'],
    materials: ['Bouclé Fabric', 'Steel', 'Wood'],
    stock: 28,
    inStock: true,
    sku: 'FRND-BDC-036',
    tags: ['Dining', 'Dining Chair', 'Bouclé Fabric', 'Steel'],
    isFeatured: true,
    dimensions: '22"W x 23"D x 32"H',
    weight: '7.2 kg',
    brand: 'Furniro Studio'
  }
];
