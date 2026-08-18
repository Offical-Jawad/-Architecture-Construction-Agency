import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { SafeImage } from '../components/ui/SafeImage';

export const Wishlist: React.FC = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product: any, selectedColor?: string) => {
    addToCart(product, 1, selectedColor);
  };

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="Wishlist"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Wishlist' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {wishlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-16 text-center border border-[#EAEAE5] shadow-xs space-y-4 max-w-2xl mx-auto"
          >
            <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto">
              <Heart className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">Your Wishlist is Empty</h2>
            <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
              Explore our curated furniture catalogue and tap the heart icon on any design to save it for later.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-8 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105"
            >
              Explore Products <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-white rounded-3xl border border-[#EAEAE5] overflow-hidden shadow-xs space-y-4"
          >
            {/* Desktop Table Header */}
            <div className="hidden md:grid grid-cols-12 bg-[#F4F3EE] p-4 text-xs font-extrabold text-[#163A2B] uppercase tracking-wider">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Unit Price</div>
              <div className="col-span-2 text-center">Stock Status</div>
              <div className="col-span-2 text-right">Action</div>
            </div>

            <div className="divide-y divide-gray-100 p-4 sm:p-6 space-y-4 md:space-y-0">
              <AnimatePresence>
                {wishlist.map((item) => (
                  <motion.div
                    key={`${item.product.id}-${item.selectedColor}`}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-4 first:pt-0 last:pb-0"
                  >
                    {/* Product details */}
                    <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F7F6F2] rounded-2xl p-2 border border-gray-100 shrink-0">
                        <SafeImage src={item.product.image} alt={item.product.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.product.id}`}
                          className="font-extrabold text-sm sm:text-base text-gray-900 hover:text-[#163A2B] line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <span className="text-xs text-gray-500 block mt-0.5">
                          Category: <strong className="text-gray-700">{item.product.category}</strong>
                        </span>
                        <button
                          onClick={() => removeFromWishlist(item.product.id)}
                          className="text-xs text-rose-500 hover:underline flex items-center gap-1 mt-2 md:hidden"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-1 md:col-span-2 flex md:justify-center items-center">
                      <span className="md:hidden text-xs text-gray-400 font-semibold mr-2">Price:</span>
                      <span className="font-extrabold text-sm text-[#163A2B]">${item.product.price.toFixed(2)}</span>
                    </div>

                    {/* Stock Status */}
                    <div className="col-span-1 md:col-span-2 flex md:justify-center items-center">
                      <span className="md:hidden text-xs text-gray-400 font-semibold mr-2">Status:</span>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full">
                        In Stock
                      </span>
                    </div>

                    {/* Action */}
                    <div className="col-span-1 md:col-span-2 flex items-center justify-end gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAddToCart(item.product, item.selectedColor)}
                        className="bg-[#163A2B] hover:bg-[#102B20] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" /> Add To Cart
                      </motion.button>
                      <button
                        onClick={() => removeFromWishlist(item.product.id)}
                        className="hidden md:flex p-2 text-gray-400 hover:text-rose-500 rounded-full hover:bg-gray-100 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Clear All Footer */}
            <div className="bg-[#FAF9F5] p-4 sm:p-6 border-t border-gray-100 flex items-center justify-between">
              <Link
                to="/shop"
                className="text-xs sm:text-sm font-bold text-[#163A2B] hover:underline flex items-center gap-1"
              >
                ← Continue Browsing
              </Link>
              <button
                onClick={clearWishlist}
                className="text-xs font-bold text-gray-500 hover:text-rose-600 transition-colors"
              >
                Clear Entire Wishlist
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <FeatureBenefits />
    </div>
  );
};
