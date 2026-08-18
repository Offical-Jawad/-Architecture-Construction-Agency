import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, WishlistItem } from '../types';
import { useToast } from './ToastContext';

interface WishlistContextType {
  wishlist: WishlistItem[];
  addToWishlist: (product: Product, color?: string) => void;
  removeFromWishlist: (productId: string) => void;
  toggleWishlist: (product: Product, color?: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    const saved = localStorage.getItem('furniro_wishlist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse wishlist', e);
      }
    }
    // Default initial mock items matching screenshot #6
    return [
      {
        product: {
          id: 'wingback-chair',
          name: 'Wingback Chair',
          category: 'Chairs',
          price: 160.00,
          oldPrice: 200.00,
          discount: 20,
          rating: 4.9,
          reviews: 83,
          image: 'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80',
          images: ['https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=800&q=80'],
          description: 'Classic chesterfield wingback armchair in genuine rich cognac leather.',
          colors: [{ name: 'Light Brown', hex: '#9E4712' }],
          stock: 8,
          inStock: true,
          sku: 'FRNC-WBC-005',
          tags: ['Chairs', 'Luxury']
        },
        addedDate: '18 April 2026',
        selectedColor: 'Light Brown'
      },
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
          description: 'Crafted with premium solid oak wood frame.',
          colors: [{ name: 'Grey', hex: '#A8A7A3' }],
          stock: 24,
          inStock: true,
          sku: 'FRNC-WSC-001',
          tags: ['Chairs']
        },
        addedDate: '17 April 2026',
        selectedColor: 'Grey'
      },
      {
        product: {
          id: 'bar-stool-leather',
          name: 'Bar Stool',
          category: 'Chairs',
          price: 48.00,
          oldPrice: 60.00,
          discount: 20,
          rating: 4.8,
          reviews: 73,
          image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80',
          images: ['https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80'],
          description: 'Sleek counter stool with saddle tan vegan leather seat.',
          colors: [{ name: 'Brown', hex: '#9B5B2E' }],
          stock: 28,
          inStock: true,
          sku: 'FRNC-BST-010',
          tags: ['Chairs', 'Dining']
        },
        addedDate: '11 April 2026',
        selectedColor: 'Brown'
      },
      {
        product: {
          id: 'wooden-nightstand',
          name: 'Wooden Nightstand',
          category: 'Storage',
          price: 54.00,
          oldPrice: 60.00,
          discount: 10,
          rating: 4.8,
          reviews: 62,
          image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=800&q=80',
          images: ['https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=800&q=80'],
          description: 'Dual-drawer Scandinavian nightstand made with natural light beechwood.',
          colors: [{ name: 'Light Brown', hex: '#D2B48C' }],
          stock: 30,
          inStock: true,
          sku: 'FRNC-WNS-003',
          tags: ['Storage', 'Nightstand']
        },
        addedDate: '05 April 2026',
        selectedColor: 'Light Brown'
      },
      {
        product: {
          id: 'brown-bean-bag-chair',
          name: 'Brown Bean Bag Chair',
          category: 'Chairs',
          price: 90.00,
          oldPrice: 100.00,
          discount: 10,
          rating: 4.9,
          reviews: 53,
          image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
          images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'],
          description: 'Structured lounger bean bag made with distressed brown leatherette.',
          colors: [{ name: 'Brown', hex: '#5D4037' }],
          stock: 14,
          inStock: true,
          sku: 'FRNC-BBB-012',
          tags: ['Chairs', 'Lounge']
        },
        addedDate: '05 April 2026',
        selectedColor: 'Brown'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('furniro_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (product: Product, color?: string) => {
    if (!isInWishlist(product.id)) {
      const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
      setWishlist((prev) => [
        ...prev,
        {
          product,
          addedDate: today,
          selectedColor: color || (product.colors && product.colors[0]?.name) || 'Default'
        }
      ]);
      showToast(`${product.name} added to your wishlist!`, 'success', 'Wishlist Updated');
    }
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from wishlist', 'info');
  };

  const toggleWishlist = (product: Product, color?: string) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product, color);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.product.id === productId);
  };

  const clearWishlist = () => {
    setWishlist([]);
    showToast('Wishlist cleared', 'info');
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        wishlistCount: wishlist.length
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
