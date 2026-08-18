import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, 
  Sparkles, Star, Plus, Quote, Mail, Instagram, ChevronDown, ChevronUp, Check
} from 'lucide-react';
import { products } from '../data/products';
import { blogs } from '../data/blogs';
import { testimonials } from '../data/testimonials';
import { faqs } from '../data/faqs';
import { ProductCard } from '../components/ui/ProductCard';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { QuickViewModal } from '../components/ui/QuickViewModal';
import { Product } from '../types';
import { useToast } from '../context/ToastContext';
import { motion } from 'motion/react';
import { SafeImage } from '../components/ui/SafeImage';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'All' | 'Latest' | 'BestSellers' | 'Featured'>('All');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(1); // default second open matching screenshot
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  // Live Flash Sale Countdown Timer
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 14,
    minutes: 48,
    seconds: 18
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filtered Products for the tab
  const getTabProducts = () => {
    switch (activeTab) {
      case 'Latest':
        return products.filter((p) => p.isLatest || p.category === 'Chairs').slice(0, 8);
      case 'BestSellers':
        return products.filter((p) => p.isBestSeller || p.rating >= 4.9).slice(0, 8);
      case 'Featured':
        return products.filter((p) => p.isFeatured).slice(0, 8);
      default:
        return products.slice(0, 8);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    showToast('Subscribed to newsletter! Use code SAVE25 for 25% off.', 'success', 'Subscribed');
    setNewsletterEmail('');
  };

  const heroRooms = [
    {
      title: 'Living Room',
      items: '2,500+ Items',
      price: '$1,500',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      link: '/shop?category=Sofa'
    },
    {
      title: 'Bed Room',
      items: '1,500+ Items',
      price: '$1,200',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
      link: '/shop?category=Beds'
    },
    {
      title: 'Dining Room',
      items: '890+ Items',
      price: '$950',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
      link: '/shop?category=Tables'
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Small Label with Sparkle */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E7E1] text-[#163A2B] text-xs font-bold shadow-xs">
              <span className="text-[#E5A93C]">🎙</span>
              <span>The Best Online Furniture Store</span>
              <Sparkles className="w-3.5 h-3.5 text-[#F5B041]" />
            </div>

            {/* Large Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#163A2B] tracking-tight leading-[1.12]">
              Explore Our Modern <br />
              <span className="text-[#163A2B]">Furniture Collection</span>
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-lg">
              Elevate your home with thoughtfully designed furniture, blending natural organic textures, enduring craftsmanship, and uncompromising comfort.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="bg-[#163A2B] hover:bg-[#102B20] text-white px-7 py-3.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg shadow-[#163A2B]/15 transition-all hover:scale-105"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop"
                className="text-[#163A2B] hover:text-[#E5A93C] font-bold text-sm underline underline-offset-4 px-3 py-2 transition-colors"
              >
                View All Products
              </Link>
            </div>

            {/* Social Proof Avatars & Rating */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-2.5 overflow-hidden">
                {[
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
                  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80'
                ].map((src, i) => (
                  <SafeImage
                    key={i}
                    src={src}
                    alt="Customer"
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover"
                  />
                ))}
                <div className="h-10 w-10 rounded-full bg-[#F5B041] text-[#163A2B] ring-2 ring-white flex items-center justify-center font-bold text-xs">
                  <Plus className="w-3.5 h-3.5" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-[#163A2B] text-sm">4.9 Ratings+</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-500">Trusted by 50K+ Customers Worldwide</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column Showcase Cards matching reference screenshot */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Primary Large Living Room Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-md group bg-[#F5F4F0] aspect-4/5">
                <SafeImage
                  src={heroRooms[activeHeroSlide % heroRooms.length].image}
                  alt={heroRooms[activeHeroSlide % heroRooms.length].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Price Tag pill */}
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                  {heroRooms[activeHeroSlide % heroRooms.length].price}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <h3 className="font-extrabold text-lg leading-tight">
                      {heroRooms[activeHeroSlide % heroRooms.length].title}
                    </h3>
                    <span className="text-xs text-gray-200">
                      {heroRooms[activeHeroSlide % heroRooms.length].items}
                    </span>
                  </div>
                  <Link
                    to={heroRooms[activeHeroSlide % heroRooms.length].link}
                    className="w-9 h-9 rounded-full bg-[#163A2B] hover:bg-[#F5B041] hover:text-[#163A2B] text-white flex items-center justify-center transition-colors shadow-md"
                    aria-label="View room category"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Secondary Bed Room Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-md group bg-[#F5F4F0] aspect-4/5 hidden sm:block">
                <SafeImage
                  src={heroRooms[(activeHeroSlide + 1) % heroRooms.length].image}
                  alt={heroRooms[(activeHeroSlide + 1) % heroRooms.length].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <h3 className="font-extrabold text-lg leading-tight">
                      {heroRooms[(activeHeroSlide + 1) % heroRooms.length].title}
                    </h3>
                    <span className="text-xs text-gray-200">
                      {heroRooms[(activeHeroSlide + 1) % heroRooms.length].items}
                    </span>
                  </div>
                  <Link
                    to={heroRooms[(activeHeroSlide + 1) % heroRooms.length].link}
                    className="w-9 h-9 rounded-full bg-[#163A2B] hover:bg-[#F5B041] hover:text-[#163A2B] text-white flex items-center justify-center transition-colors shadow-md"
                    aria-label="View category"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>

            {/* Circular Navigation Buttons at Bottom */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setActiveHeroSlide((prev) => (prev === 0 ? heroRooms.length - 1 : prev - 1))}
                className="w-10 h-10 rounded-full bg-[#163A2B] text-white flex items-center justify-center hover:bg-[#102B20] transition-colors shadow-sm"
                aria-label="Previous hero slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveHeroSlide((prev) => (prev + 1) % heroRooms.length)}
                className="w-10 h-10 rounded-full bg-[#F5B041] text-[#163A2B] flex items-center justify-center hover:bg-[#E5A93C] transition-colors shadow-sm"
                aria-label="Next hero slide"
              >
                <ChevronRight className="w-5 h-5 font-bold" />
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. FEATURE BENEFITS SECTION */}
      <FeatureBenefits />

      {/* 3. CATEGORY SHOWCASE SECTION matching screenshot 1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Chairs Showcase (Large Feature) */}
          <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] flex flex-col justify-between relative overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="z-10 space-y-2">
              <span className="text-xs font-bold text-[#E5A93C] uppercase tracking-wider">1500+ Items</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A2B]">Chairs</h2>
              <p className="text-xs text-gray-500 max-w-[200px]">
                Handcrafted ergonomic seating with refined modern upholstery and solid timber frames.
              </p>
              
              <ul className="text-xs text-gray-600 space-y-1 pt-3 font-medium">
                {['Gaming Chair', 'Lounge Chair', 'Folding Chair', 'Dining Chair', 'Office Chair', 'Armchair', 'Bar Stool', 'Club Chair'].map((sub) => (
                  <li key={sub}>
                    <Link to={`/shop?category=Chairs&sub=${encodeURIComponent(sub)}`} className="hover:text-[#163A2B] hover:font-bold transition-colors">
                      {sub}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <SafeImage
              src="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80"
              alt="Chairs"
              className="absolute -right-6 bottom-0 w-48 sm:w-56 h-auto object-contain transform group-hover:scale-105 transition-transform duration-500 pointer-events-none"
            />
          </div>

          {/* Sofa Showcase */}
          <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] flex flex-col justify-between relative overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="z-10 space-y-2">
              <span className="text-xs font-bold text-[#E5A93C] uppercase tracking-wider">750+ Items</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A2B]">Sofa</h2>
              <ul className="text-xs text-gray-600 space-y-1 pt-2 font-medium">
                {['Reception Sofa', 'Sectional Sofa', 'Armless Sofa', 'Curved Sofa', 'Lounge Sofa', 'Mid-century'].map((sub) => (
                  <li key={sub}>
                    <Link to={`/shop?category=Sofa&sub=${encodeURIComponent(sub)}`} className="hover:text-[#163A2B] hover:font-bold transition-colors">
                      {sub}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <SafeImage
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
              alt="Sofa"
              className="w-full h-40 object-contain mt-6 transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Lighting Showcase */}
          <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] flex flex-col justify-between relative overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="z-10 space-y-2">
              <span className="text-xs font-bold text-[#E5A93C] uppercase tracking-wider">450+ Items</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#163A2B]">Lighting</h2>
              <ul className="text-xs text-gray-600 space-y-1 pt-2 font-medium">
                {['Table Lights', 'Floor Lights', 'Ceiling Lights', 'Wall Lights', 'Architectural'].map((sub) => (
                  <li key={sub}>
                    <Link to={`/shop?category=Lighting&sub=${encodeURIComponent(sub)}`} className="hover:text-[#163A2B] hover:font-bold transition-colors">
                      {sub}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <SafeImage
              src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80"
              alt="Lighting"
              className="w-full h-40 object-contain mt-6 transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>
      </section>

      {/* 4. OUR PRODUCTS COLLECTIONS SECTION with interactive tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Our Products</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B] tracking-tight">
            Our Products Collections
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {[
            { id: 'All', label: 'All Products' },
            { id: 'Latest', label: 'Latest Products' },
            { id: 'BestSellers', label: 'Best Sellers' },
            { id: 'Featured', label: 'Featured Products' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#163A2B] text-white shadow-md'
                  : 'bg-white text-gray-600 hover:text-[#163A2B] border border-[#EAEAE5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {getTabProducts().map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
              showTimer={index === 0} // matching timer on first card in mockup
            />
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-md transition-all hover:scale-105"
          >
            Explore All Collections <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. FLASH SALE SECTION with live countdown timer matching screenshot 1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF9F5] rounded-3xl border border-[#EAEAE5] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center p-6 sm:p-12 gap-8">
          
          {/* Left Timer Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Limited Opportunity</span>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#163A2B] tracking-tight mt-1">
                Flash Sale!
              </h2>
              <p className="text-base sm:text-lg font-medium text-gray-700 mt-2">
                Get <span className="text-[#E5A93C] font-extrabold">25% off</span> — Limited Time Offer!
              </p>
            </div>

            {/* Countdown Digits */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              {[
                { val: String(timeLeft.days).padStart(2, '0'), label: 'Days' },
                { val: String(timeLeft.hours).padStart(2, '0'), label: 'Hours' },
                { val: String(timeLeft.minutes).padStart(2, '0'), label: 'Minutes' },
                { val: String(timeLeft.seconds).padStart(2, '0'), label: 'Seconds' }
              ].map((t, idx) => (
                <React.Fragment key={t.label}>
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl font-extrabold text-[#163A2B]">
                      {t.val}
                    </div>
                    <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mt-1">
                      {t.label}
                    </div>
                  </div>
                  {idx < 3 && <span className="text-2xl font-bold text-gray-400">:</span>}
                </React.Fragment>
              ))}
            </div>

            <div>
              <Link
                to="/shop?filter=flash-sale"
                className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-md transition-all hover:scale-105"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Images Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-md aspect-3/4">
              <img
                src="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80"
                alt="Dining setting"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md aspect-3/4 mt-6">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
                alt="Lounge sofa"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 6. DEALS OF THE DAY SECTION matching screenshot 1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Today Deals</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B] tracking-tight mt-1">
              Deals of the Day
            </h2>
          </div>
          <p className="text-xs text-gray-500 max-w-md">
            Special seasonal markdowns on bestselling armchairs, recliners, and accent seating. Limited warehouse quantities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.filter((p) => p.isDealOfDay || p.discount && p.discount >= 20).slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 7. PROMOTIONAL BANNERS matching screenshot 1 (Flat 20% Gaming & Flat 15% Wood Chair) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Banner 1: Gaming Chairs (Dark/Clean White layout) */}
          <div className="bg-white rounded-3xl p-8 border border-[#EAEAE5] shadow-xs flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-all">
            <div className="z-10 space-y-2 max-w-[240px]">
              <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">Flat 20% Discount</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#163A2B] leading-tight">
                Latest Gaming Chairs
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Engineered lumbar curves, 4D adjustable arms, and high-density cold-cure foam.
              </p>
              <div className="pt-4">
                <Link
                  to="/shop?category=Office"
                  className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-5 py-2.5 rounded-full font-bold text-xs shadow-md transition-transform group-hover:scale-105"
                >
                  Shop Now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <SafeImage
              src="https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=500&q=80"
              alt="Gaming Chair"
              className="absolute -right-4 -bottom-4 w-48 sm:w-56 h-auto object-contain transform group-hover:scale-110 transition-transform duration-500 pointer-events-none"
            />
          </div>

          {/* Banner 2: Wood Chair Collection (Warm Gold/Yellow layout matching screenshot 1) */}
          <div className="bg-[#F5B041] rounded-3xl p-8 shadow-xs flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-all text-[#163A2B]">
            <div className="z-10 space-y-2 max-w-[240px]">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#163A2B]/75">Flat 15% Discount</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#163A2B] leading-tight">
                Wood Chair Collection
              </h3>
              <p className="text-xs text-[#163A2B]/80 leading-relaxed">
                Hand-shaped solid European oak and bent beechwood chairs built to endure generations.
              </p>
              <div className="pt-4">
                <Link
                  to="/shop?category=Chairs"
                  className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-black text-white px-5 py-2.5 rounded-full font-bold text-xs shadow-md transition-transform group-hover:scale-105"
                >
                  Shop Now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <SafeImage
              src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=500&q=80"
              alt="Wood Chair"
              className="absolute -right-4 -bottom-4 w-48 sm:w-56 h-auto object-contain transform group-hover:scale-110 transition-transform duration-500 pointer-events-none"
            />
          </div>

        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION matching screenshot 1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Testimonial</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B] tracking-tight">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.slice(0, 2).map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] shadow-xs flex flex-col justify-between relative"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <SafeImage
                    src={test.avatar}
                    alt={test.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#163A2B]"
                  />
                  <div>
                    <h4 className="font-extrabold text-base text-gray-900">{test.name}</h4>
                    <span className="text-xs text-gray-500">{test.profession}</span>
                    <div className="flex text-amber-400 mt-1">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="w-10 h-10 rounded-full bg-[#FAF9F5] border border-gray-200 flex items-center justify-center text-[#163A2B]">
                  <Quote className="w-5 h-5" />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                "{test.review}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. LATEST NEWS & BLOGS SECTION matching screenshot 1 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— News & Blogs</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B] tracking-tight mt-1">
              Our Latest News & Blogs
            </h2>
          </div>
          <Link
            to="/blog"
            className="bg-[#163A2B] hover:bg-[#102B20] text-white px-5 py-2.5 rounded-full font-bold text-xs shadow-sm transition-colors w-fit"
          >
            View All Blogs
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.slice(0, 3).map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAEAE5] shadow-xs group flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-gray-100">
                <SafeImage
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-[#F5B041] text-[#163A2B] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                  {blog.date}
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <h3 className="font-extrabold text-base sm:text-lg text-gray-900 group-hover:text-[#163A2B] transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mt-2 leading-relaxed">
                    {blog.summary}
                  </p>
                </div>

                <Link
                  to={`/blog/${blog.id}`}
                  className="text-xs font-bold text-[#163A2B] hover:text-[#E5A93C] flex items-center gap-1.5 pt-2"
                >
                  Read More <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. INSTAGRAM SECTION matching screenshot 1 */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Follow Us</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B] tracking-tight">
            Follow Us On Instagram
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 px-4 max-w-7xl mx-auto">
          {[
            'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80',
            'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80'
          ].map((img, idx) => (
            <a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="relative aspect-square rounded-2xl overflow-hidden group shadow-xs block"
            >
              <SafeImage src={img} alt="Insta" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-[#163A2B]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <Instagram className="w-8 h-8 text-[#F5B041]" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 11. FAQ ACCORDION SECTION matching screenshot 1 */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Faqs</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B] tracking-tight">
            Question? Look here.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.slice(0, 6).map((faq, index) => {
            const isOpen = activeFaqIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl transition-all duration-200 border ${
                  isOpen ? 'bg-[#163A2B] text-white border-[#163A2B] shadow-md' : 'bg-white text-gray-900 border-[#EAEAE5]'
                }`}
              >
                <button
                  onClick={() => setActiveFaqIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left font-bold text-sm sm:text-base flex items-center justify-between gap-4"
                >
                  <span>{faq.question}</span>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold ${
                    isOpen ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {isOpen ? '—' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/10 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 12. SUBSCRIBE NEWSLETTER SECTION matching screenshot 1 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-[#EAEAE5] shadow-xs text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Our Newsletter</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B] tracking-tight max-w-2xl mx-auto leading-snug">
            Subscribe to Our Newsletter to Get Updates to Our Latest Collection
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            Get 20% off on your first order just by subscribing to our newsletter.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter Email Address"
                required
                className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#163A2B] bg-[#FAF9F5]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#F5B041] hover:bg-[#E5A93C] text-[#163A2B] font-extrabold text-xs sm:text-sm px-7 py-3 rounded-full shadow-md transition-all shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
