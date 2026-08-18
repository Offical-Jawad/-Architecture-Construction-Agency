import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { useToast } from './ToastContext';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, color?: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  taxFee: number;
  finalTotal: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  
  // Initial default cart items inspired by screenshot
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('furniro_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
    // Default initial mock cart items matching screenshot #14
    return [
      {
        product: {
          id: 'wooden-sofa-chair',
          name: 'Wooden Sofa Chair',
          category: 'Chairs',
          price: 80.00,
          oldPrice: 160.00,
          discount: 50,
          rating: 4.9,
          reviews: 128,
          image: 'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80',
          images: ['https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80'],
          description: 'Crafted with premium solid oak wood frame and tufted linen upholstery.',
          colors: [{ name: 'Grey', hex: '#A8A7A3' }],
          stock: 24,
          inStock: true,
          sku: 'FRNC-WSC-001',
          tags: ['Chairs', 'Living Room']
        },
        quantity: 4,
        selectedColor: 'Grey'
      },
      {
        product: {
          id: 'red-gaming-chair',
          name: 'Red Gaming Chair',
          category: 'Office',
          price: 90.00,
          oldPrice: 100.00,
          discount: 10,
          rating: 4.9,
          reviews: 245,
          image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80',
          images: ['https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80'],
          description: 'High-back ergonomic gaming chair with lumbar support pillow.',
          colors: [{ name: 'Black', hex: '#111111' }],
          stock: 42,
          inStock: true,
          sku: 'FRNC87654ABC',
          tags: ['Furniture', 'Office', 'Gaming Chair']
        },
        quantity: 2,
        selectedColor: 'Black'
      },
      {
        product: {
          id: 'swivel-chair',
          name: 'Swivel Chair',
          category: 'Chairs',
          price: 60.00,
          oldPrice: 100.00,
          discount: 40,
          rating: 4.8,
          reviews: 112,
          image: 'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80',
          images: ['https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80'],
          description: 'Modern quilted caramel swivel chair with polished chrome base.',
          colors: [{ name: 'Light Brown', hex: '#B87333' }],
          stock: 22,
          inStock: true,
          sku: 'FRNC-SWC-007',
          tags: ['Chairs', 'Office']
        },
        quantity: 1,
        selectedColor: 'Light Brown'
      },
      {
        product: {
          id: 'circular-sofa-chair',
          name: 'Circular Sofa Chair',
          category: 'Chairs',
          price: 90.00,
          oldPrice: 120.00,
          discount: 10,
          rating: 5.0,
          reviews: 94,
          image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
          images: ['https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80'],
          description: 'A cozy round papasan-style chair with bentwood base.',
          colors: [{ name: 'Brown', hex: '#8B5A2B' }],
          stock: 15,
          inStock: true,
          sku: 'FRNC-CSC-002',
          tags: ['Chairs', 'Lounge']
        },
        quantity: 2,
        selectedColor: 'Brown'
      }
    ];
  });

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(() => {
    return localStorage.getItem('furniro_coupon') || 'FURNIRO100';
  });

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('furniro_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem('furniro_coupon', appliedCoupon);
    } else {
      localStorage.removeItem('furniro_coupon');
    }
  }, [appliedCoupon]);

  const addToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    const selectedColor = color || (product.colors && product.colors[0]?.name) || 'Default';
    const selectedSize = size || (product.sizes && product.sizes[0]) || 'Standard';

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor && item.selectedSize === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedColor, selectedSize }];
      }
    });

    showToast(`Added ${quantity}x ${product.name} to cart!`, 'success', 'Cart Updated');
  };

  const removeFromCart = (productId: string, color?: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && (!color || item.selectedColor === color))));
    showToast('Item removed from cart', 'info');
  };

  const updateQuantity = (productId: string, quantity: number, color?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && (!color || item.selectedColor === color)) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    showToast('Shopping cart cleared', 'info');
  };

  const applyCoupon = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    if (clean === 'SAVE25' || clean === 'FURNIRO100' || clean === 'WELCOME10' || clean === 'DISCOUNT100') {
      setAppliedCoupon(clean);
      showToast(`Coupon "${clean}" applied successfully!`, 'success', 'Discount Applied');
      return true;
    } else {
      showToast('Invalid promo code. Try "SAVE25" or "FURNIRO100"', 'error', 'Coupon Error');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Discount calculation
  let discountAmount = 0;
  if (appliedCoupon === 'FURNIRO100' || appliedCoupon === 'DISCOUNT100') {
    discountAmount = Math.min(100.00, subtotal);
  } else if (appliedCoupon === 'SAVE25') {
    discountAmount = subtotal * 0.25;
  } else if (appliedCoupon === 'WELCOME10') {
    discountAmount = Math.min(10.00, subtotal);
  }

  const shippingFee = subtotal > 500 || subtotal === 0 ? 0.00 : 25.00;
  const taxFee = 0.00;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee + taxFee);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        discountAmount,
        shippingFee,
        taxFee,
        finalTotal,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        isCartDrawerOpen,
        setIsCartDrawerOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
