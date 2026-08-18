import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { motion } from 'motion/react';

export const Collections: React.FC = () => {
  const curatedCollections = [
    {
      id: 'nordic-minimalism',
      title: 'Nordic Organic Sanctuary',
      tagline: 'Light solid oak, bouclé textures, and warm gentle illumination.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
      itemCount: '24 Pieces',
      color: 'bg-emerald-950/40',
      features: ['100% Solid White Oak', 'Oeko-Tex Standard 100 Upholstery', 'Hand-rubbed Organic Wax'],
      link: '/shop?category=Sofa'
    },
    {
      id: 'japandi-balance',
      title: 'Japandi Zen Aesthetic',
      tagline: 'The timeless harmony of Scandinavian functionality and Japanese wabi-sabi simplicity.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
      itemCount: '18 Pieces',
      color: 'bg-amber-950/40',
      features: ['Low-Profile Geometries', 'Natural Rattan & Ashwood', 'Earthy Neutral Palettes'],
      link: '/shop?category=Chairs'
    },
    {
      id: 'executive-lounge',
      title: 'Mid-Century Executive Suite',
      tagline: 'Deep walnut veneers, brushed brass accents, and full-grain Italian leather.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
      itemCount: '32 Pieces',
      color: 'bg-stone-950/40',
      features: ['Top-Grain Hand-Aged Leather', 'Brushed Architectural Brass', 'Ergonomic Workstation Support'],
      link: '/shop?category=Office'
    },
    {
      id: 'solarium-outdoor',
      title: 'Solarium & Botanical Living',
      tagline: 'Weatherproof Grade-A teak and sunbrella fabrics for tranquil patio retreats.',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      itemCount: '15 Pieces',
      color: 'bg-teal-950/40',
      features: ['Grade-A Plantation Teak', 'Sunbrella UV-Resistant Weaves', 'Quick-Dry Drainage Cores'],
      link: '/shop?category=Outdoor'
    }
  ];

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="Curated Collections"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Collections' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto space-y-2"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Design Directions</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B]">
            Harmonious Living Spaces, Conceived by Master Designers
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Each collection is thoughtfully orchestrated so you can furnish an entire room with cohesive proportions, matching wood tones, and complementary fabrics.
          </p>
        </motion.div>

        {/* Collections Stack */}
        <div className="space-y-12">
          {curatedCollections.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className={`bg-white rounded-3xl overflow-hidden border border-[#EAEAE5] shadow-xs hover:shadow-2xl hover:border-[#163A2B]/20 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Side (7 cols) */}
              <div className={`lg:col-span-7 h-72 sm:h-96 relative overflow-hidden group ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className={`absolute inset-0 ${col.color}`} />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-[#163A2B] text-xs font-extrabold px-3 py-1 rounded-full shadow-xs">
                  {col.itemCount}
                </div>
              </div>

              {/* Text Side (5 cols) */}
              <div className={`lg:col-span-5 p-8 sm:p-12 space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Signature Lookbook
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#163A2B] leading-tight">
                    {col.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-1">
                    {col.tagline}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-gray-100">
                  {col.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to={col.link}
                    className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-7 py-3 rounded-full font-bold text-xs shadow-md transition-transform hover:scale-105"
                  >
                    View Collection <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
