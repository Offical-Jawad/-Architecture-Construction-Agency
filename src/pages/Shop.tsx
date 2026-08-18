import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, SlidersHorizontal, ChevronDown, Check } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { QuickViewModal } from '../components/ui/QuickViewModal';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [minPrice, setMinPrice] = useState<number>(20);
  const [maxPrice, setMaxPrice] = useState<number>(600);
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('default');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
    const q = searchParams.get('search');
    if (q) setSearchQuery(q);
  }, [searchParams]);

  const categoriesList = ['All', 'Chairs', 'Sofa', 'Lighting', 'Tables', 'Beds', 'Office', 'Outdoor', 'Storage', 'Dining'];

  const colorOptions = [
    { name: 'Brown', hex: '#8B5A2B' },
    { name: 'Grey', hex: '#8E9297' },
    { name: 'Black', hex: '#111111' },
    { name: 'Green', hex: '#163A2B' },
    { name: 'Red', hex: '#990000' },
    { name: 'Orange', hex: '#E5A93C' },
    { name: 'Blue', hex: '#1A2B4C' },
    { name: 'White', hex: '#F8F9FA' }
  ];

  const materialOptions = ['All', 'Wood', 'Solid Oak', 'Leather', 'Linen Blend', 'Steel', 'Bouclé Fabric', 'Teak'];

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      // Price range
      if (product.price < minPrice || product.price > maxPrice) {
        return false;
      }
      // Color
      if (selectedColor !== 'All') {
        const hasColor = product.colors && product.colors.some((c) => c.name.toLowerCase().includes(selectedColor.toLowerCase()));
        if (!hasColor) return false;
      }
      // Material
      if (selectedMaterial !== 'All') {
        const hasMat = product.materials && product.materials.some((m) => m.toLowerCase().includes(selectedMaterial.toLowerCase()));
        if (!hasMat) return false;
      }
      // Stock
      if (inStockOnly && !product.inStock) {
        return false;
      }
      // Search
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          (product.tags && product.tags.some((t) => t.toLowerCase().includes(q)));
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isLatest ? 1 : 0) - (a.isLatest ? 1 : 0);
      return 0;
    });
  }, [selectedCategory, minPrice, maxPrice, selectedColor, selectedMaterial, inStockOnly, searchQuery, sortBy]);

  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setMinPrice(20);
    setMaxPrice(600);
    setSelectedColor('All');
    setSelectedMaterial('All');
    setInStockOnly(false);
    setSearchQuery('');
    setSortBy('default');
    setSearchParams({});
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedColor !== 'All' ||
    selectedMaterial !== 'All' ||
    inStockOnly ||
    searchQuery !== '' ||
    minPrice > 20 ||
    maxPrice < 600;

  return (
    <div className="space-y-12 pb-12">
      {/* Page Header */}
      <PageHeader
        title="Shop"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Shop' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* DESKTOP SIDEBAR FILTERS (matching screenshot 13) */}
          <div className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-[#EAEAE5] shadow-xs space-y-6">
              
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#163A2B]" /> Filter Options
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearAllFilters}
                    className="text-xs font-bold text-[#E5A93C] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-gray-900">Category</h4>
                <div className="space-y-2 max-h-52 overflow-y-auto pr-2">
                  {categoriesList.map((cat) => (
                    <label key={cat} className="flex items-center gap-2.5 text-xs sm:text-[13px] text-gray-700 cursor-pointer hover:text-[#163A2B]">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => {
                          setSelectedCategory(cat);
                          setCurrentPage(1);
                        }}
                        className="rounded-full text-[#163A2B] focus:ring-[#163A2B]"
                      />
                      <span>{cat === 'All' ? 'All Categories' : cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-3 pt-3 border-t border-gray-100">
                <div className="flex justify-between items-center text-xs font-bold text-gray-900">
                  <h4>Price</h4>
                  <span className="text-[#163A2B] font-extrabold">${minPrice} - ${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="600"
                  step="10"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#163A2B] cursor-pointer"
                />
              </div>

              {/* Color Swatches */}
              <div className="space-y-3 pt-3 border-t border-gray-100">
                <h4 className="font-bold text-sm text-gray-900">Color</h4>
                <div className="grid grid-cols-2 gap-2">
                  {colorOptions.map((c) => {
                    const isSelected = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        onClick={() => {
                          setSelectedColor(isSelected ? 'All' : c.name);
                          setCurrentPage(1);
                        }}
                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs text-left transition-colors ${
                          isSelected ? 'border-[#163A2B] bg-[#FAF9F5] font-bold text-[#163A2B]' : 'border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full border border-gray-300 shrink-0" style={{ backgroundColor: c.hex }} />
                        <span className="truncate">{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Material */}
              <div className="space-y-3 pt-3 border-t border-gray-100">
                <h4 className="font-bold text-sm text-gray-900">Material</h4>
                <div className="space-y-1.5">
                  {materialOptions.map((mat) => (
                    <label key={mat} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-[#163A2B]">
                      <input
                        type="radio"
                        name="material"
                        checked={selectedMaterial === mat}
                        onChange={() => {
                          setSelectedMaterial(mat);
                          setCurrentPage(1);
                        }}
                        className="rounded-full text-[#163A2B] focus:ring-[#163A2B]"
                      />
                      <span>{mat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-3 pt-3 border-t border-gray-100">
                <h4 className="font-bold text-sm text-gray-900">Availability</h4>
                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-[#163A2B]">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => {
                      setInStockOnly(e.target.checked);
                      setCurrentPage(1);
                    }}
                    className="rounded-sm text-[#163A2B] focus:ring-[#163A2B]"
                  />
                  <span>In Stock Only</span>
                </label>
              </div>

            </div>
          </div>

          {/* MAIN PRODUCT AREA (Right Columns) */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Top Toolbar & Active Filter Pills matching screenshot 13 */}
            <div className="bg-white rounded-2xl p-4 border border-[#EAEAE5] shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsMobileFiltersOpen(true)}
                    className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF9F5] border border-gray-200 text-xs font-bold text-gray-800"
                  >
                    <Filter className="w-3.5 h-3.5 text-[#163A2B]" /> Filters
                  </button>
                  <p className="text-xs text-gray-500 font-medium">
                    Showing <strong className="text-gray-900">{filteredProducts.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, filteredProducts.length)}</strong> of <strong className="text-gray-900">{filteredProducts.length}</strong> results
                  </p>
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <span className="text-xs text-gray-500 font-medium whitespace-nowrap">Sort by :</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-800 bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  >
                    <option value="default">Default Sorting</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest Arrivals</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Tags (Yellow & White pills like screenshot 13) */}
              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100 text-xs">
                  <span className="text-gray-400 font-semibold">Active Filter:</span>
                  
                  {maxPrice < 600 && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5B041] text-[#163A2B] font-bold">
                      Price : ${minPrice} - ${maxPrice}
                      <button onClick={() => setMaxPrice(600)} className="hover:opacity-75">×</button>
                    </span>
                  )}

                  {selectedCategory !== 'All' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5B041] text-[#163A2B] font-bold">
                      {selectedCategory}
                      <button onClick={() => setSelectedCategory('All')} className="hover:opacity-75">×</button>
                    </span>
                  )}

                  {selectedColor !== 'All' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5B041] text-[#163A2B] font-bold">
                      Color: {selectedColor}
                      <button onClick={() => setSelectedColor('All')} className="hover:opacity-75">×</button>
                    </span>
                  )}

                  {selectedMaterial !== 'All' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5B041] text-[#163A2B] font-bold">
                      Material: {selectedMaterial}
                      <button onClick={() => setSelectedMaterial('All')} className="hover:opacity-75">×</button>
                    </span>
                  )}

                  {inStockOnly && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5B041] text-[#163A2B] font-bold">
                      In Stock
                      <button onClick={() => setInStockOnly(false)} className="hover:opacity-75">×</button>
                    </span>
                  )}

                  <button
                    onClick={clearAllFilters}
                    className="text-xs font-bold text-gray-500 hover:text-gray-900 underline ml-2"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border border-[#EAEAE5] space-y-4">
                <div className="w-16 h-16 bg-[#FAF9F5] rounded-full flex items-center justify-center mx-auto text-gray-400">
                  <Filter className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No furniture matching your filter selection</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Try adjusting the price slider or resetting specific color / category options to view more pieces.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-[#163A2B] text-white font-bold text-xs px-6 py-2.5 rounded-full hover:bg-[#102B20] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            )}

            {/* Pagination matching screenshot 13 */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-8">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 hover:bg-[#163A2B] hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  aria-label="Previous page"
                >
                  &lt;
                </button>

                {[...Array(totalPages)].map((_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-9 h-9 rounded-full text-xs font-extrabold transition-colors ${
                        currentPage === page
                          ? 'bg-[#F5B041] text-[#163A2B] shadow-sm'
                          : 'border border-gray-200 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 hover:bg-[#163A2B] hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  aria-label="Next page"
                >
                  &gt;
                </button>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Feature Benefits Banner */}
      <FeatureBenefits />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-2xl p-6 overflow-y-auto flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h3 className="font-extrabold text-base text-gray-900 flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#163A2B]" /> Filter Options
                  </h3>
                  <button
                    onClick={() => setIsMobileFiltersOpen(false)}
                    className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-3">
                  <h4 className="font-bold text-sm text-gray-900">Category</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {categoriesList.map((cat) => (
                      <label key={cat} className="flex items-center gap-2.5 text-xs text-gray-700 cursor-pointer">
                        <input
                          type="radio"
                          name="mobile_category"
                          checked={selectedCategory === cat}
                          onChange={() => {
                            setSelectedCategory(cat);
                            setCurrentPage(1);
                          }}
                          className="rounded-full text-[#163A2B] focus:ring-[#163A2B]"
                        />
                        <span>{cat === 'All' ? 'All Categories' : cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <div className="flex justify-between items-center text-xs font-bold text-gray-900">
                    <h4>Price</h4>
                    <span className="text-[#163A2B] font-extrabold">${minPrice} - ${maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="600"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#163A2B]"
                  />
                </div>

                {/* Colors */}
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <h4 className="font-bold text-sm text-gray-900">Color</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {colorOptions.map((c) => {
                      const isSelected = selectedColor === c.name;
                      return (
                        <button
                          key={c.name}
                          onClick={() => {
                            setSelectedColor(isSelected ? 'All' : c.name);
                            setCurrentPage(1);
                          }}
                          className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs text-left ${
                            isSelected ? 'border-[#163A2B] bg-[#FAF9F5] font-bold text-[#163A2B]' : 'border-gray-200 text-gray-700'
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: c.hex }} />
                          <span className="truncate">{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Materials */}
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <h4 className="font-bold text-sm text-gray-900">Material</h4>
                  <div className="space-y-1.5">
                    {materialOptions.map((mat) => (
                      <label key={mat} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                        <input
                          type="radio"
                          name="mobile_material"
                          checked={selectedMaterial === mat}
                          onChange={() => {
                            setSelectedMaterial(mat);
                            setCurrentPage(1);
                          }}
                          className="rounded-full text-[#163A2B] focus:ring-[#163A2B]"
                        />
                        <span>{mat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* In Stock */}
                <div className="space-y-3 pt-3 border-t border-gray-100">
                  <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={(e) => {
                        setInStockOnly(e.target.checked);
                        setCurrentPage(1);
                      }}
                      className="rounded-sm text-[#163A2B] focus:ring-[#163A2B]"
                    />
                    <span className="font-bold text-gray-900">In Stock Only</span>
                  </label>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 space-y-2">
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="w-full bg-[#163A2B] text-white py-3 rounded-xl font-bold text-xs shadow-sm"
                >
                  Apply Filters ({filteredProducts.length} items)
                </button>
                {hasActiveFilters && (
                  <button
                    onClick={() => {
                      clearAllFilters();
                      setIsMobileFiltersOpen(false);
                    }}
                    className="w-full bg-gray-100 text-gray-700 py-2.5 rounded-xl font-bold text-xs"
                  >
                    Reset All
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
