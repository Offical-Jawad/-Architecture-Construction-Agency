import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, Lock, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const Checkout: React.FC = () => {
  const { cart, subtotal, finalTotal, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'card' | 'cod' | 'paypal'>('card');
  const [agreed, setAgreed] = useState(true);

  // Form Fields matching screenshot 10
  const [formData, setFormData] = useState({
    firstName: user?.name.split(' ')[0] || 'John',
    lastName: user?.name.split(' ')[1] || 'Doe',
    company: '',
    country: 'United States (US)',
    street: '742 Evergreen Terrace, Apt 4B',
    city: 'Springfield',
    state: 'Oregon',
    zip: '97477',
    phone: '+1 (555) 234-5678',
    email: user?.email || 'john.doe@example.com',
    notes: 'Please leave at the side porch behind the planter.'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast('Your cart is empty', 'error');
      navigate('/shop');
      return;
    }
    if (!agreed) {
      showToast('Please accept the website terms and conditions', 'error');
      return;
    }

    // Create Order Object
    const newOrderId = 'FRN-' + Math.floor(100000 + Math.random() * 900000);
    const orderObj = {
      id: newOrderId,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Processing' as const,
      total: finalTotal,
      items: [...cart],
      shippingAddress: `${formData.street}, ${formData.city}, ${formData.state} ${formData.zip}`,
      paymentMethod: paymentMethod === 'bank' ? 'Direct Bank Transfer' : paymentMethod === 'card' ? 'Credit Card' : paymentMethod === 'cod' ? 'Cash on Delivery' : 'PayPal'
    };

    addOrder(orderObj);
    clearCart();
    navigate(`/order-success?orderId=${newOrderId}`);
  };

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="Checkout"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Cart', path: '/cart' },
          { label: 'Checkout' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Billing Details (7 cols) matching screenshot 10 */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] shadow-xs space-y-6">
              <h2 className="text-2xl font-extrabold text-[#163A2B] border-b border-gray-100 pb-4">
                Billing Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Company Name (Optional)</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Design Studio LLC"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Country / Region *</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                >
                  <option value="United States (US)">United States (US)</option>
                  <option value="United Kingdom (UK)">United Kingdom (UK)</option>
                  <option value="Canada (CA)">Canada (CA)</option>
                  <option value="Australia (AU)">Australia (AU)</option>
                  <option value="Germany (DE)">Germany (DE)</option>
                  <option value="Japan (JP)">Japan (JP)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Street Address *</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  placeholder="House number and street name"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Town / City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">State / Province *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">ZIP / Postal Code *</label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Order Notes (Optional)</label>
                <textarea
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Notes about your delivery, e.g. special gate codes or apartment floor."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                />
              </div>

            </div>
          </div>

          {/* Right Order Summary & Payment (5 cols) matching screenshot 10 */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAEAE5] shadow-xs space-y-6">
              <h2 className="text-2xl font-extrabold text-[#163A2B] border-b border-gray-100 pb-4">
                Your Order
              </h2>

              {/* Items List */}
              <div className="space-y-3 divide-y divide-gray-100">
                <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider pb-2">
                  <span>Product</span>
                  <span>Subtotal</span>
                </div>

                {cart.map((item) => (
                  <div key={`${item.product.id}-${item.selectedColor}`} className="flex justify-between text-xs sm:text-sm pt-2">
                    <span className="text-gray-700 font-medium">
                      {item.product.name} <strong className="text-gray-900">× {item.quantity}</strong>
                    </span>
                    <span className="font-bold text-[#163A2B]">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Subtotals */}
              <div className="pt-4 border-t border-gray-200 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-emerald-700">Free Worldwide</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#163A2B] pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-2xl font-extrabold text-[#163A2B]">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Methods Accordion matching screenshot 10 */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <h4 className="font-extrabold text-sm text-gray-900">Select Payment Method</h4>

                {/* Direct Bank Transfer */}
                <label className="block p-3 rounded-2xl border border-gray-200 bg-[#FAF9F5] cursor-pointer">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'bank'}
                      onChange={() => setPaymentMethod('bank')}
                      className="text-[#163A2B] focus:ring-[#163A2B]"
                    />
                    <span className="font-bold text-xs sm:text-sm text-gray-900">Direct Bank Transfer</span>
                  </div>
                  {paymentMethod === 'bank' && (
                    <p className="text-xs text-gray-500 mt-2 pl-6 leading-relaxed">
                      Make your payment directly into our bank account. Please use your Order ID as the payment reference.
                    </p>
                  )}
                </label>

                {/* Credit Card */}
                <label className="block p-3 rounded-2xl border border-gray-200 bg-[#FAF9F5] cursor-pointer">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="text-[#163A2B] focus:ring-[#163A2B]"
                    />
                    <span className="font-bold text-xs sm:text-sm text-gray-900 flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#163A2B]" /> Credit / Debit Card
                    </span>
                  </div>
                  {paymentMethod === 'card' && (
                    <div className="mt-3 pl-6 space-y-2">
                      <input
                        type="text"
                        placeholder="Card Number (4242 •••• •••• 4242)"
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs bg-white focus:outline-hidden"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs bg-white focus:outline-hidden"
                        />
                        <input
                          type="text"
                          placeholder="CVC / CVV"
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs bg-white focus:outline-hidden"
                        />
                      </div>
                    </div>
                  )}
                </label>

                {/* Cash on Delivery */}
                <label className="block p-3 rounded-2xl border border-gray-200 bg-[#FAF9F5] cursor-pointer">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="text-[#163A2B] focus:ring-[#163A2B]"
                    />
                    <span className="font-bold text-xs sm:text-sm text-gray-900">Cash on Delivery</span>
                  </div>
                </label>
              </div>

              {/* Terms agreement */}
              <div className="flex items-start gap-2 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 rounded-sm text-[#163A2B] focus:ring-[#163A2B]"
                />
                <label htmlFor="terms" className="text-xs text-gray-500 leading-tight">
                  I have read and agree to the website <Link to="/terms" target="_blank" className="text-[#163A2B] font-bold underline hover:text-[#E5A93C]">terms and conditions</Link> *
                </label>
              </div>

              {/* Submit Place Order Button */}
              <button
                type="submit"
                className="w-full bg-[#163A2B] hover:bg-[#102B20] text-white py-4 rounded-2xl font-bold text-sm shadow-md transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                Place Order (${finalTotal.toFixed(2)}) <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <Lock className="w-3.5 h-3.5" /> 256-Bit Bank-Grade SSL Secure Checkout
              </div>
            </div>
          </div>

        </form>
      </div>

      <FeatureBenefits />
    </div>
  );
};
