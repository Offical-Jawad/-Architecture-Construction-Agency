import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User as UserIcon, Menu, X, ChevronDown, ArrowRight, Package, Truck, LogOut, LayoutDashboard } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { categories } from '../../data/categories';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from '../ui/SafeImage';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { totalItems, setIsCartDrawerOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated, user, logout, orders } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories', hasMegaMenu: true },
    { name: 'Collections', path: '/collections' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Blog', path: '/blog' }
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#EAEAE5]'
          : 'bg-white border-b border-[#F0EFEB]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-[#163A2B] text-[#F5B041] flex items-center justify-center font-extrabold text-xl shadow-sm transition-transform group-hover:scale-105">
              F
            </div>
            <span className="font-bold text-2xl tracking-tight text-[#163A2B] font-['Plus_Jakarta_Sans']">
              Furniture<span className="text-[#F5B041]">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              if (link.hasMegaMenu) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setIsMegaMenuOpen(true)}
                    onMouseLeave={() => setIsMegaMenuOpen(false)}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center gap-1 text-[15px] font-medium transition-colors py-2 ${
                        isActive || location.pathname.startsWith('/categories')
                          ? 'text-[#163A2B] font-semibold'
                          : 'text-[#4A5550] hover:text-[#163A2B]'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </Link>

                    {/* Mega Menu Dropdown */}
                    <AnimatePresence>
                      {isMegaMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full -left-20 w-[780px] bg-white rounded-2xl shadow-2xl border border-[#EAEAE5] p-6 grid grid-cols-5 gap-6 z-50 mt-1"
                        >
                          {categories.slice(0, 4).map((cat) => (
                            <div key={cat.id} className="space-y-3">
                              <Link
                                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                                className="font-bold text-[#163A2B] text-sm hover:text-[#E5A93C] transition-colors block pb-1 border-b border-gray-100"
                              >
                                {cat.name}
                              </Link>
                              <ul className="space-y-1.5 text-xs text-gray-600">
                                {cat.subCategories.slice(0, 6).map((sub) => (
                                  <li key={sub}>
                                    <Link
                                      to={`/shop?category=${encodeURIComponent(cat.name)}&sub=${encodeURIComponent(sub)}`}
                                      className="hover:text-[#163A2B] hover:font-medium transition-colors block py-0.5"
                                    >
                                      {sub}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}

                          {/* Promotional Card in Mega Menu matching screenshot 12 & 7 */}
                          <div className="bg-[#F5B041] rounded-xl p-4 flex flex-col justify-between text-white relative overflow-hidden group">
                            <div className="z-10">
                              <span className="text-[11px] uppercase tracking-wider text-black/70 font-semibold">— Latest Offers</span>
                              <h4 className="font-bold text-gray-900 text-base leading-tight mt-1 mb-2">25% Off on Furniture</h4>
                            </div>
                            <Link
                              to="/shop"
                              className="z-10 inline-flex items-center gap-1 text-xs font-bold text-white bg-[#163A2B] px-3 py-1.5 rounded-lg hover:bg-black transition-colors w-fit"
                            >
                              Shop Now <ArrowRight className="w-3 h-3" />
                            </Link>
                            <SafeImage
                              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80"
                              alt="Promotion"
                              className="absolute -right-4 -bottom-4 w-28 h-28 object-cover rounded-full opacity-30 mix-blend-multiply pointer-events-none"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#163A2B] font-semibold'
                      : 'text-[#4A5550] hover:text-[#163A2B]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            
            {/* Search Icon */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 text-[#163A2B] hover:text-[#E5A93C] hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Search catalog"
              title="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Orders Icon Button */}
            <Link
              to={isAuthenticated ? "/account?tab=orders" : "/login"}
              className="relative p-2.5 text-[#163A2B] hover:text-[#E5A93C] hover:bg-gray-100 rounded-full transition-colors"
              aria-label={`My Orders, ${orders.length} orders`}
              title="My Orders"
            >
              <Package className="w-5 h-5" />
              {isAuthenticated && orders.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#163A2B] text-[#F5B041] text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-xs border border-white">
                  {orders.length}
                </span>
              )}
            </Link>

            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative p-2.5 text-[#163A2B] hover:text-[#E5A93C] hover:bg-gray-100 rounded-full transition-colors"
              aria-label={`Wishlist, ${wishlistCount} items`}
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#E5A93C] text-[#163A2B] text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-xs border border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative p-2.5 text-[#163A2B] hover:text-[#E5A93C] hover:bg-gray-100 rounded-full transition-colors"
              aria-label={`Shopping cart, ${totalItems} items`}
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#163A2B] text-[#F5B041] text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-xs border border-white">
                  {totalItems}
                </span>
              )}
            </button>

            {/* User Profile / Login with Dropdown */}
            <div className="relative">
              {isAuthenticated ? (
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  onBlur={() => setTimeout(() => setIsUserMenuOpen(false), 200)}
                  className="p-1.5 text-[#163A2B] hover:text-[#E5A93C] hover:bg-gray-100 rounded-full transition-colors flex items-center gap-1.5 focus:outline-hidden"
                  aria-label="User menu"
                  title="Account Menu"
                >
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border-2 border-[#E5A93C]"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#163A2B] text-[#F5B041] flex items-center justify-center text-xs font-bold">
                      {user?.name.charAt(0)}
                    </div>
                  )}
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500 hidden sm:block" />
                </button>
              ) : (
                <Link
                  to="/login"
                  className="p-2.5 text-[#163A2B] hover:text-[#E5A93C] hover:bg-gray-100 rounded-full transition-colors flex items-center"
                  aria-label="Sign In"
                  title="Sign In"
                >
                  <UserIcon className="w-5 h-5" />
                </Link>
              )}

              {/* User Dropdown Menu */}
              <AnimatePresence>
                {isAuthenticated && isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 text-xs"
                  >
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="font-bold text-gray-900 text-sm truncate">{user?.name}</p>
                      <p className="text-gray-400 truncate text-[11px]">{user?.email}</p>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/account?tab=dashboard"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-gray-700 hover:bg-[#FAF9F5] hover:text-[#163A2B] font-medium"
                      >
                        <LayoutDashboard className="w-4 h-4 text-gray-500" />
                        <span>Dashboard</span>
                      </Link>

                      <Link
                        to="/account?tab=orders"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-2 text-gray-700 hover:bg-[#FAF9F5] hover:text-[#163A2B] font-bold"
                      >
                        <span className="flex items-center gap-2.5">
                          <Package className="w-4 h-4 text-[#E5A93C]" />
                          <span>My Orders</span>
                        </span>
                        <span className="bg-[#163A2B] text-white text-[10px] px-2 py-0.5 rounded-full font-extrabold">
                          {orders.length}
                        </span>
                      </Link>

                      <Link
                        to="/track-order"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-gray-700 hover:bg-[#FAF9F5] hover:text-[#163A2B] font-medium"
                      >
                        <Truck className="w-4 h-4 text-gray-500" />
                        <span>Track Shipment</span>
                      </Link>
                    </div>

                    <div className="pt-1 border-t border-gray-100">
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          logout();
                          navigate('/login');
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-rose-600 hover:bg-rose-50 font-semibold text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#163A2B] hover:bg-gray-100 rounded-lg transition-colors ml-1"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-[#EAEAE5] px-6 py-5 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-base font-medium py-1.5 border-b border-gray-100 ${
                    location.pathname === link.path
                      ? 'text-[#163A2B] font-bold'
                      : 'text-gray-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  to={isAuthenticated ? "/account?tab=orders" : "/login"}
                  className="flex items-center justify-between py-2 text-sm font-bold text-[#163A2B] bg-[#FAF9F5] px-3.5 rounded-xl border border-gray-200"
                >
                  <span className="flex items-center gap-2.5">
                    <Package className="w-4 h-4 text-[#E5A93C]" />
                    <span>My Orders</span>
                  </span>
                  {isAuthenticated && (
                    <span className="bg-[#163A2B] text-white text-xs px-2.5 py-0.5 rounded-full font-extrabold">
                      {orders.length}
                    </span>
                  )}
                </Link>

                <Link
                  to="/track-order"
                  className="flex items-center gap-2.5 py-2 text-sm text-gray-700 hover:text-[#163A2B] px-3"
                >
                  <Truck className="w-4 h-4 text-[#E5A93C]" />
                  <span>Track Order Status</span>
                </Link>
                
                <Link
                  to="/faq"
                  className="text-sm text-gray-600 hover:text-[#163A2B] px-3"
                >
                  Help & FAQs
                </Link>

                {isAuthenticated ? (
                  <Link
                    to="/account?tab=dashboard"
                    className="text-sm font-bold text-[#163A2B] flex items-center gap-2 mt-2 px-3"
                  >
                    My Account ({user?.name})
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    className="mt-2 text-center bg-[#163A2B] text-white py-2.5 rounded-xl font-medium text-sm hover:bg-[#122E21]"
                  >
                    Sign In / Register
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
