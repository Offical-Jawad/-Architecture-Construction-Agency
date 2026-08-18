import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { 
  LayoutDashboard, Package, MapPin, User, LogOut, 
  CheckCircle2, Clock, Truck, Eye, ArrowRight, ShoppingBag, ChevronRight
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SafeImage } from '../components/ui/SafeImage';

interface AccountProps {
  defaultTab?: 'dashboard' | 'orders' | 'addresses' | 'details';
}

export const Account: React.FC<AccountProps> = ({ defaultTab = 'dashboard' }) => {
  const { user, logout, updateProfile, orders } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const queryTab = searchParams.get('tab') as 'dashboard' | 'orders' | 'addresses' | 'details' | null;
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'addresses' | 'details'>(
    queryTab || defaultTab
  );

  useEffect(() => {
    if (queryTab) {
      setActiveTab(queryTab);
    } else if (defaultTab) {
      setActiveTab(defaultTab);
    }
  }, [queryTab, defaultTab]);

  const handleTabChange = (tab: 'dashboard' | 'orders' | 'addresses' | 'details') => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // Account details form state
  const [firstName, setFirstName] = useState(user?.name.split(' ')[0] || 'Rosie');
  const [lastName, setLastName] = useState(user?.name.split(' ')[1] || 'Morgan');
  const [displayName, setDisplayName] = useState(user?.name || 'Rosie Morgan');
  const [email, setEmail] = useState(user?.email || 'rosie.morgan@example.com');

  if (!user) {
    return (
      <div className="space-y-12 pb-12">
        <PageHeader
          title="My Account"
          breadcrumbs={[
            { label: 'Home', path: '/' },
            { label: 'My Account' }
          ]}
        />
        <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
          <h2 className="text-2xl font-extrabold text-[#163A2B]">Please Sign In</h2>
          <p className="text-xs text-gray-500">Sign in to view your dashboard and orders.</p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-7 py-3 rounded-full font-bold text-xs"
          >
            Sign In Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    showToast('You have been logged out.', 'info');
    navigate('/login');
  };

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: `${firstName} ${lastName}`.trim(), email });
    showToast('Account details updated successfully!', 'success');
  };

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="My Account"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'My Account' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Navigation Sidebar matching screenshot 15 */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-4 border border-[#EAEAE5] shadow-xs space-y-1">
            <button
              onClick={() => handleTabChange('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-[#163A2B] text-white shadow-xs'
                  : 'text-gray-700 hover:bg-[#FAF9F5]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </button>

            <button
              onClick={() => handleTabChange('orders')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all ${
                activeTab === 'orders'
                  ? 'bg-[#163A2B] text-white shadow-xs ring-2 ring-[#163A2B]/20'
                  : 'text-gray-700 hover:bg-[#FAF9F5]'
              }`}
            >
              <span className="flex items-center gap-3"><Package className="w-4 h-4 text-[#E5A93C]" /> Orders</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-extrabold ${
                activeTab === 'orders' ? 'bg-[#E5A93C] text-[#163A2B]' : 'bg-[#FAF9F5] text-gray-800 border border-gray-200'
              }`}>
                {orders.length}
              </span>
            </button>

            <button
              onClick={() => handleTabChange('addresses')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all ${
                activeTab === 'addresses'
                  ? 'bg-[#163A2B] text-white shadow-xs'
                  : 'text-gray-700 hover:bg-[#FAF9F5]'
              }`}
            >
              <MapPin className="w-4 h-4" /> Addresses
            </button>

            <button
              onClick={() => handleTabChange('details')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all ${
                activeTab === 'details'
                  ? 'bg-[#163A2B] text-white shadow-xs'
                  : 'text-gray-700 hover:bg-[#FAF9F5]'
              }`}
            >
              <User className="w-4 h-4" /> Account details
            </button>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-left text-rose-600 hover:bg-rose-50 transition-colors pt-2"
            >
              <LogOut className="w-4 h-4" /> Log out
            </button>
          </div>

          {/* Right Tab Content */}
          <div className="lg:col-span-9 bg-white rounded-3xl p-6 sm:p-10 border border-[#EAEAE5] shadow-xs">
            
            {/* TAB 1: DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Hello <strong className="text-[#163A2B] font-extrabold">{user.name}</strong> (not <span className="font-bold">{user.name}</span>?{' '}
                  <button onClick={handleLogout} className="text-[#E5A93C] font-bold underline hover:text-[#163A2B]">
                    Log out
                  </button>
                  )
                </div>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  From your account dashboard you can view your <button onClick={() => handleTabChange('orders')} className="text-[#163A2B] font-bold underline hover:text-[#E5A93C]">recent orders</button>, manage your <button onClick={() => handleTabChange('addresses')} className="text-[#163A2B] font-bold underline hover:text-[#E5A93C]">shipping and billing addresses</button>, and edit your <button onClick={() => handleTabChange('details')} className="text-[#163A2B] font-bold underline hover:text-[#E5A93C]">password and account details</button>.
                </p>

                {/* Primary Quick Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => handleTabChange('orders')}
                    className="inline-flex items-center gap-2.5 bg-[#163A2B] hover:bg-[#102B20] text-white px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-102"
                  >
                    <Package className="w-4 h-4 text-[#F5B041]" />
                    <span>View My Orders</span>
                    <span className="bg-[#F5B041] text-[#163A2B] text-xs font-black px-2 py-0.5 rounded-full ml-1">
                      {orders.length}
                    </span>
                  </button>

                  <Link
                    to="/track-order"
                    className="inline-flex items-center gap-2 bg-[#FAF9F5] hover:bg-[#F2EFE9] text-[#163A2B] border border-gray-200 px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-colors"
                  >
                    <Truck className="w-4 h-4 text-[#E5A93C]" />
                    <span>Track Shipment</span>
                  </Link>

                  <button
                    onClick={() => handleTabChange('addresses')}
                    className="inline-flex items-center gap-2 bg-[#FAF9F5] hover:bg-[#F2EFE9] text-[#163A2B] border border-gray-200 px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#163A2B]" />
                    <span>Saved Addresses</span>
                  </button>
                </div>

                {/* Quick Snapshot Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <button
                    onClick={() => handleTabChange('orders')}
                    className="text-left bg-[#FAF9F5] hover:bg-[#F5F3EC] p-5 rounded-2xl border border-gray-200 space-y-1 transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
                      <span>Total Orders</span>
                      <Package className="w-4 h-4 text-[#E5A93C] group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-2xl font-extrabold text-[#163A2B]">{orders.length}</div>
                    <span className="text-[11px] font-bold text-[#E5A93C] flex items-center gap-1 group-hover:underline">
                      Click to view orders <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>

                  <button
                    onClick={() => handleTabChange('addresses')}
                    className="text-left bg-[#FAF9F5] hover:bg-[#F5F3EC] p-5 rounded-2xl border border-gray-200 space-y-1 transition-all group cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
                      <span>Saved Addresses</span>
                      <MapPin className="w-4 h-4 text-[#163A2B] group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-2xl font-extrabold text-[#163A2B]">2 Active</div>
                    <span className="text-[11px] font-bold text-gray-600 flex items-center gap-1 group-hover:underline">
                      Manage addresses <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>

                  <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-gray-200 space-y-1">
                    <span className="text-xs text-gray-500 font-semibold">Membership Tier</span>
                    <div className="text-2xl font-extrabold text-[#E5A93C]">VIP Artisan</div>
                    <span className="text-[11px] text-gray-500 font-medium">Free express delivery on all orders</span>
                  </div>
                </div>

                {/* Dashboard Recent Orders Summary */}
                <div className="pt-4 border-t border-gray-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-base font-extrabold text-[#163A2B]">Recent Orders</h4>
                      <p className="text-xs text-gray-500">Your latest purchases and shipment progress</p>
                    </div>
                    <button
                      onClick={() => handleTabChange('orders')}
                      className="text-xs font-bold text-[#163A2B] hover:text-[#E5A93C] flex items-center gap-1 underline"
                    >
                      View All ({orders.length}) <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl p-4 bg-[#FAF9F5]/50 space-y-4">
                    {orders.slice(0, 2).map((ord) => (
                      <div key={ord.id} className="pt-3 first:pt-0 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#163A2B]">
                              <Package className="w-4 h-4" />
                            </span>
                            <div>
                              <strong className="text-xs sm:text-sm text-gray-900 font-bold">Order #{ord.id}</strong>
                              <span className="text-[11px] text-gray-400 block">{ord.date}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                              {ord.status}
                            </span>
                            <strong className="text-xs sm:text-sm font-extrabold text-[#163A2B]">${ord.total.toFixed(2)}</strong>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {ord.items.map((it: any, idx: number) => {
                            const itemImg = it.image || it.product?.image || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80';
                            const itemName = it.name || it.product?.name || 'Furniture Piece';
                            const itemQty = it.quantity || 1;
                            return (
                              <div key={idx} className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-xl border border-gray-200 text-xs">
                                <SafeImage src={itemImg} alt={itemName} className="w-6 h-6 object-contain" />
                                <span className="font-semibold text-gray-800 truncate max-w-[130px]">{itemName}</span>
                                <span className="text-gray-400">×{itemQty}</span>
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="text-gray-500 truncate max-w-[200px]">
                            📍 {typeof ord.shippingAddress === 'string' ? ord.shippingAddress : `${ord.shippingAddress?.street || ''}, ${ord.shippingAddress?.city || ''}`}
                          </span>
                          <div className="flex items-center gap-3">
                            <Link to={`/track-order?orderId=${encodeURIComponent(ord.id)}`} className="font-bold text-[#163A2B] hover:text-[#E5A93C] flex items-center gap-1">
                              Track <Truck className="w-3 h-3" />
                            </Link>
                            <button onClick={() => handleTabChange('orders')} className="font-bold text-[#E5A93C] hover:underline">
                              Details →
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#163A2B]">Your Orders ({orders.length})</h3>
                    <p className="text-xs text-gray-500">Track current status and order invoices</p>
                  </div>
                  <Link
                    to="/shop"
                    className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#163A2B] hover:text-[#E5A93C] bg-[#FAF9F5] px-3.5 py-2 rounded-full border border-gray-200"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Continue Shopping
                  </Link>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-12 space-y-3 bg-[#FAF9F5] rounded-2xl border border-gray-200 p-6">
                    <Package className="w-12 h-12 text-gray-300 mx-auto" />
                    <h4 className="font-bold text-gray-800">No orders placed yet</h4>
                    <p className="text-xs text-gray-500 max-w-sm mx-auto">When you purchase furniture, your orders and tracking details will appear here.</p>
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-6 py-2.5 rounded-full font-bold text-xs shadow-md mt-2"
                    >
                      Start Shopping <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100 space-y-6">
                    {orders.map((ord) => {
                      const addressStr = typeof ord.shippingAddress === 'string'
                        ? ord.shippingAddress
                        : ord.shippingAddress
                          ? `${ord.shippingAddress.street || ''}, ${ord.shippingAddress.city || ''}, ${ord.shippingAddress.state || ''} ${ord.shippingAddress.zipCode || ''}`
                          : 'Standard Delivery';

                      return (
                        <div key={ord.id} className="pt-6 first:pt-0 space-y-4 bg-[#FAF9F5]/60 p-5 sm:p-6 rounded-2xl border border-gray-200 shadow-2xs">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
                            <div>
                              <span className="text-xs text-gray-400 block font-medium">Order Number</span>
                              <strong className="text-sm font-extrabold text-[#163A2B]">{ord.id}</strong>
                            </div>
                            <div>
                              <span className="text-xs text-gray-400 block font-medium">Order Date</span>
                              <span className="text-xs font-semibold text-gray-700">{ord.date}</span>
                            </div>
                            <div>
                              <span className="text-xs text-gray-400 block font-medium">Status</span>
                              <span className={`text-xs font-extrabold px-3 py-1 rounded-full inline-block ${
                                ord.status === 'Delivered' 
                                  ? 'bg-emerald-100 text-emerald-800' 
                                  : ord.status === 'Cancelled' 
                                  ? 'bg-rose-100 text-rose-800' 
                                  : 'bg-amber-100 text-amber-900'
                              }`}>
                                {ord.status}
                              </span>
                            </div>
                            <div>
                              <span className="text-xs text-gray-400 block font-medium">Total Amount</span>
                              <strong className="text-base font-extrabold text-[#163A2B]">${ord.total.toFixed(2)}</strong>
                            </div>
                          </div>

                          {/* Items list */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {ord.items.map((it: any, idx: number) => {
                              const itemImg = it.image || it.product?.image || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80';
                              const itemName = it.name || it.product?.name || 'Furniture Item';
                              const itemPrice = it.price || it.product?.price || 0;
                              const itemQty = it.quantity || 1;
                              const itemProdId = it.productId || it.product?.id || '';

                              return (
                                <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200">
                                  <div className="w-12 h-12 bg-[#FAF9F5] rounded-lg p-1 border border-gray-100 shrink-0">
                                    <SafeImage src={itemImg} alt={itemName} className="w-full h-full object-contain" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    {itemProdId ? (
                                      <Link to={`/product/${itemProdId}`} className="font-bold text-xs text-gray-900 hover:text-[#163A2B] truncate block">
                                        {itemName}
                                      </Link>
                                    ) : (
                                      <span className="font-bold text-xs text-gray-900 truncate block">
                                        {itemName}
                                      </span>
                                    )}
                                    <span className="text-[11px] text-gray-500 block">
                                      Qty: {itemQty} × ${itemPrice.toFixed(2)}
                                      {it.color && <span className="ml-1 text-gray-400">({it.color})</span>}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Footer details */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 text-xs border-t border-gray-200">
                            <span className="text-gray-600">
                              <strong className="text-gray-900">Destination:</strong> {addressStr}
                            </span>
                            <div className="flex items-center gap-2">
                              <Link
                                to={`/track-order?orderId=${encodeURIComponent(ord.id)}`}
                                className="inline-flex items-center gap-1.5 bg-[#163A2B] hover:bg-[#102B20] text-white px-4 py-2 rounded-xl font-bold transition-all shadow-xs"
                              >
                                <Truck className="w-3.5 h-3.5 text-[#F5B041]" /> Track Order
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: ADDRESSES */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <h3 className="text-xl font-extrabold text-[#163A2B]">Saved Addresses</h3>
                <p className="text-xs text-gray-500">
                  The following addresses will be used on the checkout page by default.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Billing */}
                  <div className="bg-[#FAF9F5] p-6 rounded-2xl border border-gray-200 space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-sm text-gray-900">Billing Address</h4>
                      <button className="text-xs font-bold text-[#E5A93C] hover:underline">Edit</button>
                    </div>
                    <address className="not-italic text-xs text-gray-600 leading-relaxed">
                      {user.name}<br />
                      742 Evergreen Terrace<br />
                      Apt 4B<br />
                      Springfield, OR 97477<br />
                      United States (US)
                    </address>
                  </div>

                  {/* Shipping */}
                  <div className="bg-[#FAF9F5] p-6 rounded-2xl border border-gray-200 space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-sm text-gray-900">Shipping Address</h4>
                      <button className="text-xs font-bold text-[#E5A93C] hover:underline">Edit</button>
                    </div>
                    <address className="not-italic text-xs text-gray-600 leading-relaxed">
                      {user.name}<br />
                      742 Evergreen Terrace<br />
                      Apt 4B<br />
                      Springfield, OR 97477<br />
                      United States (US)
                    </address>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: ACCOUNT DETAILS */}
            {activeTab === 'details' && (
              <form onSubmit={handleSaveDetails} className="space-y-6">
                <h3 className="text-xl font-extrabold text-[#163A2B]">Account Details</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">First Name *</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Last Name *</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Display Name *</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                  <span className="text-[11px] text-gray-400 mt-1 block">This will be how your name will be displayed in reviews and dashboard.</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>

                {/* Password change section */}
                <div className="pt-4 border-t border-gray-100 space-y-4">
                  <h4 className="font-bold text-sm text-gray-900">Password Change</h4>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Current Password (leave blank to leave unchanged)</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-[#163A2B] hover:bg-[#102B20] text-white px-8 py-3 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105"
                >
                  Save Changes
                </button>
              </form>
            )}

          </div>

        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
