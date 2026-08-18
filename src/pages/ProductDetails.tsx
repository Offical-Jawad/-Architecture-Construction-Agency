import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Star, Heart, ShoppingBag, ChevronLeft, ChevronRight, Check, 
  Share2, ShieldCheck, Truck, RotateCcw, Upload, ThumbsUp 
} from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { Review } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { SafeImage } from '../components/ui/SafeImage';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const product = products.find((p) => p.id === id) || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Default');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'Description' | 'Additional' | 'Reviews'>('Description');

  // Customer Reviews State matching screenshot 7 & 11
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: 'rev_1',
      userName: 'Kristin Watson',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      date: '1 month ago',
      verified: true,
      title: 'Ultimate Comfort and Support - A Gamer’s Dream Chair!',
      comment: 'I’ve been using this chair for my design studio and long streaming sessions. The ergonomic lumbar contouring and dense molded foam cushion completely eradicated my lower back fatigue. Incredibly solid frame and premium stitching.',
      images: [
        'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=300&q=80'
      ]
    },
    {
      id: 'rev_2',
      userName: 'Bessie Cooper',
      userAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      date: '2 months ago',
      verified: true,
      title: 'Excellent Product, I like It!',
      comment: 'I bought this chair for my son and he absolutely loves it. The assembly took less than 15 minutes and the materials feel thick, soft, and luxurious. Highly recommended!',
    },
    {
      id: 'rev_3',
      userName: 'Darlene Robertson',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      date: '2 months ago',
      verified: true,
      title: 'Amazing Product, Awesome!',
      comment: 'As someone who spends 10+ hours a day at my workstation, having reliable adjustability is essential. The 4D armrests and smooth recline mechanism exceeded all expectations.',
    },
    {
      id: 'rev_4',
      userName: 'Jerome Bell',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      date: '2 months ago',
      verified: true,
      title: 'Awesome Product, Love It!',
      comment: 'Stunning craftsmanship. The leather finish is supple and easy to clean. Delivery was prompt and well packaged with zero scuffs.',
    }
  ]);

  // Review Form State
  const [newReviewerName, setNewReviewerName] = useState('');
  const [newReviewerEmail, setNewReviewerEmail] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');

  const isLiked = isInWishlist(product.id);

  const imagesList = product.images && product.images.length > 0 ? product.images : [product.image];

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
    navigate('/checkout');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewerName || !newReviewComment) {
      showToast('Please fill out your name and review details', 'error');
      return;
    }

    const newRev: Review = {
      id: 'rev_' + Date.now(),
      userName: newReviewerName,
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      rating: newReviewRating,
      date: 'Just now',
      verified: true,
      title: newReviewTitle || 'Verified Customer Review',
      comment: newReviewComment
    };

    setReviewsList([newRev, ...reviewsList]);
    setNewReviewerName('');
    setNewReviewerEmail('');
    setNewReviewTitle('');
    setNewReviewComment('');
    showToast('Your review has been published!', 'success', 'Review Added');
  };

  const relatedProducts = products.filter((p) => p.id !== product.id && (p.category === product.category || p.category === 'Chairs')).slice(0, 4);

  return (
    <div className="space-y-16 pb-12">
      {/* Page Header Breadcrumb */}
      <PageHeader
        title="Shop"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Shop', path: '/shop' },
          { label: product.category, path: `/shop?category=${encodeURIComponent(product.category)}` },
          { label: 'Product Details' }
        ]}
      />

      {/* Main Product Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Gallery (7 cols on lg) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Main Active Image Viewport */}
            <div className="relative aspect-square bg-[#F7F6F2] rounded-3xl overflow-hidden border border-[#EAEAE5] flex items-center justify-center p-8 shadow-xs">
              <SafeImage
                src={imagesList[activeImageIndex] || product.image}
                alt={product.name}
                className="w-full h-full object-contain transition-all duration-300"
              />

              {/* Prev / Next floating circular buttons */}
              {imagesList.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#163A2B] text-white flex items-center justify-center hover:bg-[#102B20] transition-transform hover:scale-105 shadow-md"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev + 1) % imagesList.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#F5B041] text-[#163A2B] flex items-center justify-center hover:bg-[#E5A93C] transition-transform hover:scale-105 shadow-md"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5 font-bold" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails Row */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl bg-[#F7F6F2] border-2 p-2 shrink-0 transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#163A2B] shadow-sm scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <SafeImage src={img} alt="Thumbnail" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Buy Box (5 cols on lg) matching screenshots */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{product.category}</span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100/80 px-3 py-0.5 rounded-full">
                  In Stock
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mt-1">
                {product.name}
              </h1>

              {/* Rating & Reviews Count */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700">
                  {product.rating.toFixed(1)} ({product.reviews} Review)
                </span>
              </div>

              {/* Price & Discounts */}
              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#163A2B]">
                  ${product.price.toFixed(2)}
                </span>
                {product.oldPrice && (
                  <span className="text-lg text-gray-400 line-through">
                    ${product.oldPrice.toFixed(2)}
                  </span>
                )}
                {product.discount && (
                  <span className="text-xs font-bold text-white bg-[#163A2B] px-3 py-1 rounded-full">
                    {product.discount}% OFF
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-gray-600 mt-4 leading-relaxed">
                {product.detailedDescription || product.description}
              </p>
            </div>

            {/* Colors Swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <div className="text-xs font-bold text-gray-800">
                  Color : <span className="font-normal text-gray-600">{selectedColor}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedColor === c.name ? 'border-[#163A2B] scale-110 shadow-sm' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      aria-label={`Select color ${c.name}`}
                    >
                      {selectedColor === c.name && (
                        <Check className={`w-3.5 h-3.5 ${c.hex === '#FFFFFF' || c.hex === '#F8F9FA' ? 'text-gray-900' : 'text-white'}`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes (if present) */}
            {product.sizes && product.sizes.length > 1 && (
              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold text-gray-800">Available Sizes:</div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                        selectedSize === s
                          ? 'border-[#163A2B] bg-[#163A2B] text-white'
                          : 'border-gray-200 text-gray-700 bg-white hover:border-gray-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Action Row: Quantity + Add To Cart + Buy Now + Wishlist */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-3">
                
                {/* Quantity */}
                <div className="flex items-center border border-gray-200 rounded-2xl bg-[#FAF9F5] px-3 py-1.5">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-7 h-7 flex items-center justify-center font-extrabold text-gray-600 hover:text-black"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-sm text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center font-extrabold text-gray-600 hover:text-black"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#163A2B] hover:bg-[#102B20] text-white py-3.5 px-6 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.02]"
                >
                  <ShoppingBag className="w-4 h-4" /> Add To Cart
                </button>

                {/* Buy Now */}
                <button
                  onClick={handleBuyNow}
                  className="bg-[#F5B041] hover:bg-[#E5A93C] text-[#163A2B] py-3.5 px-6 rounded-2xl font-extrabold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02]"
                >
                  Buy Now
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product, selectedColor)}
                  className={`p-3.5 rounded-2xl border border-gray-200 hover:bg-gray-50 transition-colors ${
                    isLiked ? 'text-rose-500 bg-rose-50 border-rose-200' : 'text-gray-600'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-rose-500' : ''}`} />
                </button>
              </div>

              {/* SKU, Tags & Share details matching screenshots */}
              <div className="pt-4 border-t border-gray-100 space-y-2 text-xs text-gray-600">
                <div>
                  <strong className="text-gray-900">SKU :</strong> {product.sku}
                </div>
                <div>
                  <strong className="text-gray-900">Tags :</strong> {product.tags.join(', ')}
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <strong className="text-gray-900">Share :</strong>
                  <div className="flex items-center gap-2 text-gray-500">
                    <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#163A2B] font-bold">f</a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#163A2B] font-bold">𝕏</a>
                    <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#163A2B] font-bold">P</a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#163A2B] font-bold">IG</a>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* PRODUCT TABS SECTION matching screenshot 7 & 11 */}
        <div className="mt-16 sm:mt-24 space-y-8">
          
          {/* Tab Navigation */}
          <div className="flex items-center justify-center gap-8 sm:gap-12 border-b border-gray-200 pb-4">
            {[
              { id: 'Description', label: 'Description' },
              { id: 'Additional', label: 'Additional Information' },
              { id: 'Reviews', label: `Review (${reviewsList.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`text-base sm:text-lg font-extrabold pb-2 relative transition-colors ${
                  activeTab === tab.id
                    ? 'text-[#163A2B]'
                    : 'text-gray-400 hover:text-gray-700'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#163A2B] rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Product Tabs Content */}
          <div className="min-h-[260px]">
            <AnimatePresence mode="wait">
              {activeTab === 'Description' && (
                <motion.div
                  key="desc"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-4xl mx-auto space-y-6 text-gray-600 text-xs sm:text-sm leading-relaxed"
                >
                  <p>
                    {product.detailedDescription || product.description} Handcrafted in our bespoke woodshop using time-honored joinery techniques, this furniture piece embodies Nordic design principles: clean geometries, tactile raw materials, and effortless everyday utility.
                  </p>
                  
                  <ul className="space-y-2 pt-2">
                    {[
                      '100% Solid Kiln-Dried Hardwood Construction prevents seasonal shrinkage and warping.',
                      'Non-Toxic Multi-Coat Lacquer Finish protects against moisture spills and everyday scratches.',
                      'High-Resiliency Foam Cushions maintain their supportive bounce across decades.',
                      'Sustainably Sourced from FSC-Certified European managed timber reserves.'
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-[#F5B041] text-[#163A2B] flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* TAB 2: ADDITIONAL INFORMATION */}
              {activeTab === 'Additional' && (
                <motion.div
                  key="additional"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs"
                >
                  <table className="w-full text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#F5B041] text-[#163A2B] font-extrabold">
                        <th className="py-3.5 px-6 text-left w-1/3">Feature</th>
                        <th className="py-3.5 px-6 text-left">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      <tr>
                        <td className="py-3.5 px-6 font-semibold bg-[#FAF9F5]">Seat Material</td>
                        <td className="py-3.5 px-6">{product.materials?.join(', ') || 'Solid Wood / Top-Grain Leather'}</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-6 font-semibold bg-[#FAF9F5]">Color</td>
                        <td className="py-3.5 px-6">{product.colors.map(c => c.name).join(', ')}</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-6 font-semibold bg-[#FAF9F5]">Item Weight</td>
                        <td className="py-3.5 px-6">{product.weight || '25 Kilograms'}</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-6 font-semibold bg-[#FAF9F5]">Dimensions</td>
                        <td className="py-3.5 px-6">{product.dimensions || '21"D x 21"W x 48"H'}</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-6 font-semibold bg-[#FAF9F5]">Brand</td>
                        <td className="py-3.5 px-6">{product.brand || 'Furniro Craft'}</td>
                      </tr>
                    </tbody>
                  </table>
                </motion.div>
              )}

              {/* TAB 3: REVIEWS */}
              {activeTab === 'Reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-4xl mx-auto space-y-12"
                >
              
              {/* Rating Overview Summary Box */}
              <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
                <div className="sm:col-span-4 text-center sm:text-left space-y-2 border-b sm:border-b-0 sm:border-r border-gray-200 pb-4 sm:pb-0 sm:pr-6">
                  <div className="text-4xl sm:text-5xl font-extrabold text-[#163A2B]">
                    4.9 <span className="text-xs text-gray-500 font-normal">out of 5</span>
                  </div>
                  <div className="flex justify-center sm:justify-start text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 font-medium">({reviewsList.length} Customer Reviews)</p>
                </div>

                {/* Progress bars */}
                <div className="sm:col-span-8 space-y-2 text-xs font-semibold text-gray-600">
                  {[
                    { star: '5 Star', pct: '85%' },
                    { star: '4 Star', pct: '12%' },
                    { star: '3 Star', pct: '3%' },
                    { star: '2 Star', pct: '0%' },
                    { star: '1 Star', pct: '0%' }
                  ].map((bar) => (
                    <div key={bar.star} className="flex items-center gap-3">
                      <span className="w-12 text-right">{bar.star}</span>
                      <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-[#F5B041] rounded-full" style={{ width: bar.pct }} />
                      </div>
                      <span className="w-8 text-left text-gray-400">{bar.pct}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review List */}
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <h3 className="font-extrabold text-lg text-gray-900">Review List</h3>
                  <span className="text-xs text-gray-500 font-medium">Showing 1-{reviewsList.length} of {reviewsList.length} results</span>
                </div>

                {reviewsList.map((rev) => (
                  <div key={rev.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img src={rev.userAvatar} alt={rev.userName} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                        <div>
                          <h4 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                            {rev.userName}
                            {rev.verified && <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">Verified</span>}
                          </h4>
                          <span className="text-[11px] text-gray-400">{rev.date}</span>
                        </div>
                      </div>

                      <div className="flex text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </div>

                    <h5 className="font-bold text-sm text-gray-900">{rev.title}</h5>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{rev.comment}</p>

                    {/* Customer Photo Attachments */}
                    {rev.images && rev.images.length > 0 && (
                      <div className="flex gap-2 pt-2">
                        {rev.images.map((img, i) => (
                          <div key={i} className="w-16 h-16 rounded-xl overflow-hidden border border-gray-200 bg-[#FAF9F5] p-1">
                            <img src={img} alt="review attachment" className="w-full h-full object-contain" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Add Your Review Form matching screenshot 7 */}
              <div className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] space-y-6">
                <div>
                  <h3 className="text-xl font-extrabold text-gray-900">Add your review</h3>
                  <p className="text-xs text-gray-500 mt-1">Your email address will not be published. Required fields are marked *</p>
                </div>

                <form onSubmit={handleAddReview} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Name *</label>
                      <input
                        type="text"
                        value={newReviewerName}
                        onChange={(e) => setNewReviewerName(e.target.value)}
                        placeholder="Ex. John Doe"
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#163A2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Email *</label>
                      <input
                        type="email"
                        value={newReviewerEmail}
                        onChange={(e) => setNewReviewerEmail(e.target.value)}
                        placeholder="example@gmail.com"
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#163A2B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Your Rating *</label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReviewRating(star)}
                          className="p-1 text-amber-400 hover:scale-110 transition-transform"
                        >
                          <Star className={`w-5 h-5 ${star <= newReviewRating ? 'fill-amber-400' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Add Review Title *</label>
                    <input
                      type="text"
                      value={newReviewTitle}
                      onChange={(e) => setNewReviewTitle(e.target.value)}
                      placeholder="Write Title here"
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#163A2B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Add Detailed Review *</label>
                    <textarea
                      rows={4}
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      placeholder="Write here..."
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#163A2B]"
                    />
                  </div>

                  {/* Photo Drag & Drop placeholder */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Photo / Video (Optional)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center bg-white cursor-pointer hover:border-[#163A2B] transition-colors">
                      <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                      <p className="text-xs text-gray-500 font-medium">Drag a Photo or Video</p>
                      <span className="text-xs font-bold text-[#163A2B] underline">Browse</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-[#163A2B] hover:bg-[#102B20] text-white font-bold text-xs px-8 py-3 rounded-xl shadow-md transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              </div>

            </motion.div>
          )}
          </AnimatePresence>
          </div>

        </div>

        {/* RELATED PRODUCTS SECTION */}
        <div className="mt-20 space-y-8">
          <div className="text-center space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Related Products</span>
            <h2 className="text-3xl font-extrabold text-[#163A2B] tracking-tight">
              Explore Related Products
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </div>

      <FeatureBenefits />
    </div>
  );
};
