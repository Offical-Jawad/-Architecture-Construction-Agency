import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Order, Address, PaymentCard } from '../types';
import { useToast } from './ToastContext';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  register: (name: string, email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updatedData: Partial<User>) => void;
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status' | 'statusStep' | 'transactionId'>) => Order;
  cancelOrder: (orderId: string) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  addPaymentMethod: (card: Omit<PaymentCard, 'id'>) => void;
  deletePaymentMethod: (id: string) => void;
}

const defaultUser: User = {
  id: 'usr_1',
  name: 'Leslie Cooper',
  firstName: 'Leslie',
  lastName: 'Cooper',
  email: 'example@gmail.com',
  phone: '+0123-456-789',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  gender: 'Female',
  addresses: [
    {
      id: 'addr_1',
      name: 'Bessie Cooper',
      street: '2464 Royal Ln. Mesa',
      city: 'Mesa',
      state: 'New Jersey',
      zipCode: '45463',
      country: 'United States',
      phone: '+0123-456-789',
      isDefault: true
    },
    {
      id: 'addr_2',
      name: 'Bessie Cooper',
      street: '6391 Elgin St. Celina',
      city: 'Celina',
      state: 'Delaware',
      zipCode: '10299',
      country: 'United States',
      phone: '+0123-456-789',
      isDefault: false
    }
  ],
  paymentMethods: [
    {
      id: 'pm_1',
      cardHolder: 'Leslie Cooper',
      cardNumber: '4716 9627 1635 8047',
      expiryDate: '02/30',
      type: 'visa',
      isDefault: true
    },
    {
      id: 'pm_2',
      cardHolder: 'Leslie Cooper',
      cardNumber: 'example@paypal.com',
      expiryDate: 'N/A',
      type: 'paypal',
      isDefault: false
    }
  ]
};

const defaultOrders: Order[] = [
  {
    id: '#SDGT1254FD',
    date: '20 April 2026',
    estimatedDelivery: '24 April 2026',
    status: 'Accepted',
    statusStep: 2,
    subtotal: 740.00,
    shipping: 0.00,
    taxes: 0.00,
    discount: 100.00,
    total: 640.00,
    paymentMethod: 'Paypal',
    transactionId: 'TR542SSFE',
    shippingAddress: {
      firstName: 'Leslie',
      lastName: 'Cooper',
      street: '2464 Royal Ln. Mesa',
      city: 'Mesa',
      state: 'New Jersey',
      zipCode: '45463',
      country: 'United States',
      phone: '+0123-456-789',
      email: 'example@gmail.com'
    },
    items: [
      {
        productId: 'wooden-sofa-chair',
        name: 'Wooden Sofa Chair',
        price: 80.00,
        quantity: 4,
        color: 'Grey',
        image: 'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=400&q=80'
      },
      {
        productId: 'red-gaming-chair',
        name: 'Red Gaming Chair',
        price: 90.00,
        quantity: 2,
        color: 'Black',
        image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=400&q=80'
      },
      {
        productId: 'swivel-chair',
        name: 'Swivel Chair',
        price: 60.00,
        quantity: 1,
        color: 'Light Brown',
        image: 'https://images.unsplash.com/photo-1580481077197-a7ea64724a73?auto=format&fit=crop&w=400&q=80'
      },
      {
        productId: 'circular-sofa-chair',
        name: 'Circular Sofa Chair',
        price: 90.00,
        quantity: 2,
        color: 'Brown',
        image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=400&q=80'
      }
    ]
  },
  {
    id: '#SDGT7412DF',
    date: '10 February 2026',
    estimatedDelivery: '12 February 2026',
    status: 'Delivered',
    statusStep: 5,
    subtotal: 48.00,
    shipping: 0.00,
    taxes: 0.00,
    discount: 0.00,
    total: 48.00,
    paymentMethod: 'Cash',
    transactionId: 'TR9918KFF',
    shippingAddress: {
      firstName: 'Leslie',
      lastName: 'Cooper',
      street: '2464 Royal Ln. Mesa',
      city: 'Mesa',
      state: 'New Jersey',
      zipCode: '45463',
      country: 'United States',
      phone: '+0123-456-789',
      email: 'example@gmail.com'
    },
    items: [
      {
        productId: 'bar-stool-leather',
        name: 'Bar Stool',
        price: 48.00,
        quantity: 1,
        color: 'Brown',
        image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=400&q=80'
      }
    ]
  }
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('furniro_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse user', e);
      }
    }
    return defaultUser;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('furniro_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse orders', e);
      }
    }
    return defaultOrders;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('furniro_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('furniro_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('furniro_orders', JSON.stringify(orders));
  }, [orders]);

  const login = async (email: string): Promise<boolean> => {
    const loggedUser: User = {
      ...defaultUser,
      email: email || defaultUser.email
    };
    setUser(loggedUser);
    showToast('Signed in successfully!', 'success', 'Welcome Back');
    return true;
  };

  const register = async (name: string, email: string): Promise<boolean> => {
    const parts = name.split(' ');
    const firstName = parts[0] || 'User';
    const lastName = parts.slice(1).join(' ') || '';
    const newUser: User = {
      id: 'usr_' + Date.now(),
      name,
      firstName,
      lastName,
      email,
      phone: '+1 234 567 890',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      addresses: [],
      paymentMethods: []
    };
    setUser(newUser);
    showToast('Account created successfully!', 'success', 'Welcome to Furniro');
    return true;
  };

  const logout = () => {
    setUser(null);
    showToast('Logged out of your account', 'info');
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (!user) return;
    setUser({ ...user, ...updatedData });
    showToast('Profile updated successfully', 'success');
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status' | 'statusStep' | 'transactionId'>): Order => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `#SDGT${randomSuffix}FD`;
    const transactionId = `TR${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    
    // Estimated delivery in 4 days
    const delivDate = new Date();
    delivDate.setDate(delivDate.getDate() + 4);
    const estimatedDelivery = delivDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

    const newOrder: Order = {
      id: orderId,
      date: today,
      estimatedDelivery,
      status: 'Accepted',
      statusStep: 2,
      transactionId,
      ...orderData
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Cancelled' as const, statusStep: 0 } : o))
    );
    showToast(`Order ${orderId} has been cancelled`, 'info');
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (!user) return;
    const newAddr: Address = { ...address, id: 'addr_' + Date.now() };
    const updated = [...user.addresses, newAddr];
    setUser({ ...user, addresses: updated });
    showToast('New address saved', 'success');
  };

  const updateAddress = (id: string, address: Partial<Address>) => {
    if (!user) return;
    const updated = user.addresses.map((a) => (a.id === id ? { ...a, ...address } : a));
    setUser({ ...user, addresses: updated });
    showToast('Address updated', 'success');
  };

  const deleteAddress = (id: string) => {
    if (!user) return;
    const updated = user.addresses.filter((a) => a.id !== id);
    setUser({ ...user, addresses: updated });
    showToast('Address deleted', 'info');
  };

  const addPaymentMethod = (card: Omit<PaymentCard, 'id'>) => {
    if (!user) return;
    const newCard: PaymentCard = { ...card, id: 'pm_' + Date.now() };
    const updated = [...user.paymentMethods, newCard];
    setUser({ ...user, paymentMethods: updated });
    showToast('Payment card saved', 'success');
  };

  const deletePaymentMethod = (id: string) => {
    if (!user) return;
    const updated = user.paymentMethods.filter((c) => c.id !== id);
    setUser({ ...user, paymentMethods: updated });
    showToast('Payment method removed', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        orders,
        addOrder,
        cancelOrder,
        addAddress,
        updateAddress,
        deleteAddress,
        addPaymentMethod,
        deletePaymentMethod
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
