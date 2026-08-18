import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { SafeImage } from './SafeImage';

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, isCartDrawerOpen, setIsCartDrawerOpen, subtotal, finalTotal, appliedCoupon } = useCart();
  const navigate = useNavigate();

  if (!isCartDrawerOpen) return null;

  const handleCheckout = () => {
    setIsCartDrawerOpen(false);
    navigate('/checkout');
  };

  const handleViewCart = () => {
    setIsCartDrawerOpen(false);
    navigate('/cart');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartDrawerOpen(false)}
          className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        />

        {/* Drawer Container */}
        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#163A2B]" />
                <h3 className="font-bold text-lg text-gray-900">Your Cart</h3>
                <span className="bg-[#FAF9F5] border border-gray-200 text-xs font-bold px-2 py-0.5 rounded-full text-[#163A2B]">
                  {cart.length} items
                </span>
              </div>
              <button
                onClick={() => setIsCartDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors"
                aria-label="Close cart drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <div className="w-16 h-16 bg-[#FAF9F5] rounded-full flex items-center justify-center mx-auto text-gray-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <p className="text-gray-600 font-medium">Your shopping bag is empty</p>
                  <button
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      navigate('/shop');
                    }}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#163A2B] hover:underline"
                  >
                    Start Browsing Products <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedColor}`}
                    className="flex items-center gap-4 p-3 rounded-2xl border border-gray-100 bg-[#FAF9F5]"
                  >
                    <div className="w-16 h-16 bg-white rounded-xl overflow-hidden border border-gray-200 p-1 shrink-0">
                      <SafeImage src={item.product.image} alt={item.product.name} className="w-full h-full object-contain" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item.product.id}`}
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="font-bold text-sm text-gray-900 hover:text-[#163A2B] truncate block"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Color: <span className="font-medium text-gray-700">{item.selectedColor}</span>
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-200 rounded-lg bg-white px-2 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedColor)}
                            className="text-xs font-bold text-gray-600 px-1 hover:text-black"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold px-2">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedColor)}
                            className="text-xs font-bold text-gray-600 px-1 hover:text-black"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-bold text-sm text-[#163A2B]">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                      className="text-gray-400 hover:text-rose-600 p-1 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-[#FAF9F5] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Discount ({appliedCoupon}):</span>
                      <span>- ${(subtotal - finalTotal).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-[#163A2B] pt-2 border-t border-gray-200">
                    <span>Estimated Total:</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleViewCart}
                    className="py-3 px-4 rounded-xl border border-[#163A2B] text-[#163A2B] font-bold text-xs hover:bg-[#163A2B]/5 transition-colors text-center"
                  >
                    View Cart
                  </button>
                  <button
                    onClick={handleCheckout}
                    className="py-3 px-4 rounded-xl bg-[#163A2B] hover:bg-[#102B20] text-white font-bold text-xs shadow-md transition-colors text-center"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
