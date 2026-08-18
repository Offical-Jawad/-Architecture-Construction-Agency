import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, Tag, Check, RefreshCw } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { motion, AnimatePresence } from 'motion/react';
import { SafeImage } from '../components/ui/SafeImage';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, subtotal, finalTotal, appliedCoupon, applyCoupon, removeCoupon } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponInput('');
    }
  };

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="Shopping Cart"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Cart' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-16 text-center border border-[#EAEAE5] shadow-xs space-y-4 max-w-2xl mx-auto"
          >
            <div className="w-20 h-20 bg-[#FAF9F5] rounded-full flex items-center justify-center mx-auto text-gray-400">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">Your cart is currently empty</h2>
            <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
              Before proceeding to checkout you must add some products to your shopping cart.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-8 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105"
            >
              Return To Shop <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Cart Table Area (8 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-8 space-y-6"
            >
              <div className="bg-white rounded-3xl border border-[#EAEAE5] overflow-hidden shadow-xs">
                
                {/* Desktop Table Header */}
                <div className="hidden md:grid grid-cols-12 bg-[#F4F3EE] p-4 text-xs font-extrabold text-[#163A2B] uppercase tracking-wider">
                  <div className="col-span-6">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Subtotal</div>
                </div>

                {/* Items */}
                <div className="divide-y divide-gray-100 p-4 sm:p-6 space-y-4 md:space-y-0">
                  <AnimatePresence>
                    {cart.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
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
                            <div className="text-xs text-gray-500 space-x-2 mt-0.5">
                              <span>Color: <strong>{item.selectedColor}</strong></span>
                              {item.selectedSize && <span>Size: <strong>{item.selectedSize}</strong></span>}
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                              className="text-xs text-rose-500 hover:underline flex items-center gap-1 mt-2"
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

                        {/* Quantity */}
                        <div className="col-span-1 md:col-span-2 flex md:justify-center items-center">
                          <span className="md:hidden text-xs text-gray-400 font-semibold mr-2">Quantity:</span>
                          <div className="flex items-center border border-gray-200 rounded-xl bg-[#FAF9F5] px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                              className="w-6 h-6 flex items-center justify-center font-bold text-gray-600 hover:text-black"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-bold text-xs text-gray-900">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                              className="w-6 h-6 flex items-center justify-center font-bold text-gray-600 hover:text-black"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Subtotal */}
                        <div className="col-span-1 md:col-span-2 flex md:justify-end items-center">
                          <span className="md:hidden text-xs text-gray-400 font-semibold mr-2">Subtotal:</span>
                          <span className="font-extrabold text-sm text-[#163A2B]">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Table Footer Controls */}
                <div className="bg-[#FAF9F5] p-4 sm:p-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <form onSubmit={handleApplyCoupon} className="flex items-center gap-2 w-full sm:w-auto">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code (try SAVE25)"
                      className="px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#163A2B] w-full sm:w-56"
                    />
                    <button
                      type="submit"
                      className="bg-[#163A2B] hover:bg-[#102B20] text-white font-bold text-xs px-5 py-2.5 rounded-xl shrink-0 transition-colors"
                    >
                      Apply Coupon
                    </button>
                  </form>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      onClick={clearCart}
                      className="text-xs font-bold text-gray-500 hover:text-rose-600 transition-colors"
                    >
                      Clear Shopping Cart
                    </button>
                  </div>
                </div>

              </div>

              <div className="flex justify-between items-center">
                <Link
                  to="/shop"
                  className="text-xs sm:text-sm font-bold text-[#163A2B] hover:underline flex items-center gap-1"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </motion.div>

            {/* Right Cart Totals Box (4 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="lg:col-span-4 space-y-6"
            >
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] shadow-xs space-y-6">
                <h3 className="text-xl font-extrabold text-gray-900 border-b border-gray-100 pb-3">
                  Cart Totals
                </h3>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-emerald-700">Free Worldwide</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-700 font-bold bg-emerald-50 p-2.5 rounded-xl">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" /> Coupon ({appliedCoupon}):
                      </span>
                      <span>- ${(subtotal - finalTotal).toFixed(2)}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline">
                    <span className="text-base font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-extrabold text-[#163A2B]">
                      ${finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-[#163A2B] hover:bg-[#102B20] text-white py-4 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>

          </div>
        )}
      </div>

      <FeatureBenefits />
    </div>
  );
};
