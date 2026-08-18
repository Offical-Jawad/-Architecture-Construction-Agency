import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { motion } from 'motion/react';

import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  showTimer?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  showTimer = false
}) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isLiked = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-2xl border border-[#EAEAE5] overflow-hidden hover:shadow-2xl hover:border-[#163A2B]/20 transition-all duration-300 flex flex-col justify-between relative"
    >
      {/* Top Image Container */}
      <div className="relative aspect-square w-full bg-[#F6F5F2] overflow-hidden flex items-center justify-center p-4">
        {/* Discount Badge */}
        {product.discount && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-3 left-3 z-10 bg-[#163A2B] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md"
          >
            {product.discount}% off
          </motion.div>
        )}

        {/* Action Buttons Top Right */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 sm:translate-x-2">
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleWishlist(product)}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors ${
              isLiked ? 'bg-rose-50 text-rose-500' : 'bg-white text-gray-700 hover:text-rose-500 hover:bg-rose-50'
            }`}
            aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500' : ''}`} />
          </motion.button>

          {onQuickView && (
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onQuickView(product)}
              className="w-8 h-8 rounded-full bg-white text-gray-700 hover:text-[#163A2B] hover:bg-[#FAF9F5] flex items-center justify-center shadow-md transition-colors"
              aria-label="Quick preview"
            >
              <Eye className="w-4 h-4" />
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product, 1)}
            className="w-8 h-8 rounded-full bg-white text-gray-700 hover:text-[#163A2B] hover:bg-[#FAF9F5] flex items-center justify-center shadow-md transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Product Image */}
        <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain object-center transform group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Flash Sale Mini Countdown (if enabled) */}
        {showTimer && (
          <div className="absolute bottom-2 left-2 right-2 bg-[#F5B041] rounded-lg py-1 px-2 flex items-center justify-around text-[#163A2B] text-[10px] font-extrabold shadow-sm">
            <div className="text-center">
              <span>05</span> <span className="block text-[8px] font-normal uppercase">Days</span>
            </div>
            <span>:</span>
            <div className="text-center">
              <span>12</span> <span className="block text-[8px] font-normal uppercase">Hours</span>
            </div>
            <span>:</span>
            <div className="text-center">
              <span>30</span> <span className="block text-[8px] font-normal uppercase">Mins</span>
            </div>
            <span>:</span>
            <div className="text-center">
              <span>25</span> <span className="block text-[8px] font-normal uppercase">Sec</span>
            </div>
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between bg-white">
        <div>
          <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-gray-800 text-[13px]">{product.rating.toFixed(1)}</span>
            </div>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="font-bold text-gray-900 text-[15px] hover:text-[#163A2B] transition-colors line-clamp-1 mt-0.5"
          >
            {product.name}
          </Link>
        </div>

        {/* Price & Add To Cart Button */}
        <div className="pt-2 flex items-center justify-between border-t border-gray-100 mt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-extrabold text-[#163A2B] text-base">
              ${product.price.toFixed(2)}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-gray-400 line-through font-normal">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            className="text-xs font-bold text-[#163A2B] hover:text-[#E5A93C] transition-colors flex items-center gap-1 group/btn"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};
