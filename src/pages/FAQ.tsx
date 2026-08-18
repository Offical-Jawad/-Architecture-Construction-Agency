import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { faqs } from '../data/faqs';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { motion, AnimatePresence } from 'motion/react';

export const FAQ: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = ['All', 'General', 'Shipping', 'Returns', 'Warranty', 'Custom Orders'] as const;

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setOpenIndex(0);
  };

  const getCategoryCount = (cat: string) => {
    if (cat === 'All') return faqs.length;
    return faqs.filter((f) => f.category === cat).length;
  };

  const filteredFaqs = faqs.filter((f) => {
    if (selectedCategory !== 'All' && f.category !== selectedCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="Frequently Asked Questions"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'FAQs' }
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Search and Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-4 text-center"
        >
          <div className="relative max-w-xl mx-auto">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword (e.g. shipping, returns, wood care)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-gray-200 text-xs sm:text-sm bg-white shadow-xs focus:outline-hidden focus:border-[#163A2B]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => {
              const count = getCategoryCount(cat);
              const isSelected = selectedCategory === cat;
              return (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#163A2B] text-white shadow-md'
                      : 'bg-[#FAF9F5] text-gray-700 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                      isSelected
                        ? 'bg-white/25 text-white'
                        : 'bg-gray-200/80 text-gray-600'
                    }`}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* FAQs Accordion with motion */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="p-12 text-center text-gray-400 bg-white rounded-3xl border border-[#EAEAE5]">
              No questions found matching your search. Please reach out to our team below.
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className={`rounded-2xl transition-all duration-200 border overflow-hidden ${
                    isOpen
                      ? 'bg-[#163A2B] text-white border-[#163A2B] shadow-md'
                      : 'bg-white text-gray-900 border-[#EAEAE5] hover:border-gray-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full p-5 text-left font-bold text-sm sm:text-base flex items-center justify-between gap-4"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 transition-transform ${
                        isOpen ? 'bg-white/20 text-white rotate-180' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {isOpen ? '—' : '+'}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="px-5 pb-5 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/10 pt-3"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Still Have Questions Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-[#EAEAE5] text-center space-y-4"
        >
          <div className="w-14 h-14 bg-[#163A2B] text-white rounded-full flex items-center justify-center mx-auto shadow-sm">
            <MessageCircle className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-extrabold text-[#163A2B]">Still Have Questions?</h3>
          <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
            Cannot find the answer you are looking for? Please contact our friendly design concierge team.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-7 py-3 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105"
            >
              Contact Support <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

      </div>

      <FeatureBenefits />
    </div>
  );
};
