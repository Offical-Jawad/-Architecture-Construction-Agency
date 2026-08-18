export interface Product {
  id: string;
  name: string;
  category: 'Chairs' | 'Sofa' | 'Lighting' | 'Tables' | 'Beds' | 'Office' | 'Outdoor' | 'Storage' | 'Dining';
  subCategory?: string;
  price: number;
  oldPrice?: number;
  discount?: number; // e.g. 50 for 50%
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  description: string;
  detailedDescription?: string;
  colors: { name: string; hex: string }[];
  sizes?: string[];
  materials?: string[];
  stock: number;
  inStock: boolean;
  sku: string;
  tags: string[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isLatest?: boolean;
  isDealOfDay?: boolean;
  isFlashSale?: boolean;
  dimensions?: string;
  weight?: string;
  brand?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  itemCount: number;
  image: string;
  description: string;
  subCategories: string[];
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  userRole?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  images?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  image: string;
  summary: string;
  content: string;
  tags: string[];
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  profession: string;
  avatar: string;
  rating: number;
  review: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface WishlistItem {
  product: Product;
  addedDate: string;
  selectedColor?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  color?: string;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  estimatedDelivery: string;
  status: 'Order Placed' | 'Accepted' | 'In Progress' | 'On the Way' | 'Delivered' | 'Cancelled';
  statusStep: number; // 1 to 5
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  taxes: number;
  discount: number;
  total: number;
  paymentMethod: string;
  transactionId: string;
  shippingAddress: {
    firstName: string;
    lastName: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
    email: string;
  };
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface PaymentCard {
  id: string;
  cardHolder: string;
  cardNumber: string; // masked
  expiryDate: string;
  type: 'visa' | 'mastercard' | 'paypal' | 'googlepay';
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar: string;
  gender?: string;
  addresses: Address[];
  paymentMethods: PaymentCard[];
}

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  color: string;
  material: string;
  rating: number;
  inStockOnly: boolean;
  searchQuery: string;
  sortBy: 'default' | 'price-low' | 'price-high' | 'rating' | 'newest';
}
