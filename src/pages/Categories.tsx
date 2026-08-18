import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { categories } from '../data/categories';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { motion } from 'motion/react';

export const Categories: React.FC = () => {
  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="Furniture Categories"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Categories' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto space-y-2"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Browse by Room & Type</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B]">
            Crafted for Every Corner of Your Home
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            From iconic ergonomic chairs to modular deep-cushion sectionals, find timeless pieces engineered to elevate your daily living.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAEAE5] shadow-xs group hover:shadow-2xl hover:border-[#163A2B]/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-[#FAF9F5]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs text-[#F5B041] font-bold uppercase tracking-wider">{cat.itemCount}</span>
                  <h3 className="text-2xl font-extrabold">{cat.name}</h3>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <p className="text-xs text-gray-600 leading-relaxed">
                  {cat.description}
                </p>

                {cat.subCategories && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-100">
                    {cat.subCategories.map((sub) => (
                      <Link
                        key={sub}
                        to={`/shop?category=${encodeURIComponent(cat.name)}&sub=${encodeURIComponent(sub)}`}
                        className="text-[11px] font-semibold text-gray-600 bg-[#FAF9F5] hover:bg-[#163A2B] hover:text-white px-2.5 py-1 rounded-lg transition-colors border border-gray-200"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                )}

                <Link
                  to={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-[#163A2B] hover:text-[#E5A93C] transition-colors pt-2"
                >
                  Explore {cat.name} Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
