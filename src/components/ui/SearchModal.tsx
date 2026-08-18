import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { products } from '../../data/products';
import { Product } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { SafeImage } from './SafeImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
    );
    setResults(filtered);
  }, [query]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectProduct = (id: string) => {
    onClose();
    navigate(`/product/${id}`);
  };

  const handleQuickTag = (tag: string) => {
    setQuery(tag);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          className="relative bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-[#E8E7E1] overflow-hidden"
        >
          {/* Search Header */}
          <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
            <Search className="w-5 h-5 text-[#163A2B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chairs, sofas, lighting, tables, beds..."
              className="w-full text-base sm:text-lg font-medium text-gray-900 placeholder:text-gray-400 focus:outline-hidden"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-xs text-gray-400 hover:text-gray-600 px-2 py-1 bg-gray-100 rounded-md"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors shrink-0"
              aria-label="Close search"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Category & Popular Items Tags */}
          <div className="py-3 border-b border-gray-100 space-y-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold">
              <Tag className="w-3 h-3 text-[#F5B041]" />
              <span>Popular Categories & Trending Items:</span>
            </div>
            
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto no-scrollbar py-0.5">
              {[
                'All Furniture',
                'Chairs',
                'Sofa',
                'Lighting',
                'Tables',
                'Beds',
                'Office',
                'Outdoor',
                'Storage',
                'Dining',
                'Wooden Sofa Chair',
                'Bouclé Sofa',
                'Pendant Light',
                'Coffee Table',
                'Platform Bed',
                'Work Desk',
                'Teak Lounge',
                'Credenza',
                'Dining Table',
                'Daybed'
              ].map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleQuickTag(tag === 'All Furniture' ? ' ' : tag)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    (query === tag || (tag === 'All Furniture' && query === ' '))
                      ? 'bg-[#163A2B] text-white shadow-xs'
                      : 'bg-[#FAF9F5] text-gray-700 hover:bg-[#163A2B] hover:text-white border border-gray-200/80 hover:border-[#163A2B]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Results Area */}
          <div className="max-h-[380px] overflow-y-auto mt-3 space-y-2 pr-1">
            {query.trim() === '' ? (
              <div className="py-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    🔥 Featured & Top Picks
                  </span>
                  <span className="text-xs text-gray-400 font-medium">Click any item to view</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {products.slice(0, 6).map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleSelectProduct(product.id)}
                      className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#FAF9F5] hover:bg-white hover:shadow-md transition-all cursor-pointer border border-gray-100 hover:border-gray-200 group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white p-1 overflow-hidden shrink-0 border border-gray-200/60">
                        <SafeImage src={product.image} alt={product.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h5 className="text-xs font-bold text-gray-900 truncate group-hover:text-[#163A2B]">
                          {product.name}
                        </h5>
                        <p className="text-[11px] text-gray-500">{product.category}</p>
                        <p className="text-xs font-extrabold text-[#163A2B] mt-0.5">${product.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : results.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                  <Search className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-gray-700">
                  No matching furniture found for "<strong className="text-gray-900">{query}</strong>"
                </p>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Try searching for categories like <em>Chairs</em>, <em>Sofa</em>, <em>Tables</em>, <em>Lighting</em>, or <em>Beds</em>.
                </p>
              </div>
            ) : (
              results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelectProduct(product.id)}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#FAF9F5] transition-colors cursor-pointer group border border-transparent hover:border-gray-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl overflow-hidden border border-gray-100 p-1 shrink-0">
                      <SafeImage src={product.image} alt={product.name} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm group-hover:text-[#163A2B] transition-colors">
                        {product.name}
                      </h4>
                      <span className="text-xs text-gray-500">{product.category} • ★ {product.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-sm text-[#163A2B]">
                      ${product.price.toFixed(2)}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-gray-100 group-hover:bg-[#163A2B] group-hover:text-white flex items-center justify-center text-gray-600 transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {results.length > 0 && (
            <div className="pt-3 mt-3 border-t border-gray-100 text-center">
              <button
                onClick={() => {
                  onClose();
                  navigate(`/shop?search=${encodeURIComponent(query)}`);
                }}
                className="text-xs font-bold text-[#163A2B] hover:underline"
              >
                View all results in Shop Page →
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
