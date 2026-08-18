import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Truck, Package, CheckCircle2, Clock, MapPin, Search } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useToast } from '../context/ToastContext';

export const TrackOrder: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialOrderId = searchParams.get('orderId') || '';

  const [orderId, setOrderId] = useState(initialOrderId);
  const [email, setEmail] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const { showToast } = useToast();

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) {
      showToast('Please enter an Order ID', 'error');
      return;
    }

    // Generate realistic tracking result
    setTrackingResult({
      orderId: orderId.toUpperCase(),
      status: 'In Transit',
      carrier: 'White-Glove Furniture Express',
      trackingNumber: 'WGX-' + Math.floor(10000000 + Math.random() * 90000000),
      estimatedDelivery: 'Thursday, 3:00 PM - 6:00 PM',
      origin: 'Furniro Atelier, Portland OR',
      destination: 'Residential Delivery, Verified Address',
      steps: [
        { title: 'Order Confirmed & Placed', time: 'Aug 14, 09:30 AM', completed: true },
        { title: 'Handcrafted & Quality Inspected', time: 'Aug 15, 02:15 PM', completed: true },
        { title: 'Dispatched with White-Glove Courier', time: 'Aug 16, 08:45 AM', completed: true },
        { title: 'Out for Local Delivery', time: 'Expected Tomorrow', completed: false },
        { title: 'Delivered & Assembled', time: 'Pending', completed: false }
      ]
    });
  };

  useEffect(() => {
    if (initialOrderId) {
      setTrackingResult({
        orderId: initialOrderId.toUpperCase(),
        status: 'In Transit',
        carrier: 'White-Glove Furniture Express',
        trackingNumber: 'WGX-98214732',
        estimatedDelivery: 'Thursday, 3:00 PM - 6:00 PM',
        origin: 'Furniro Atelier, Portland OR',
        destination: 'Residential Delivery, Verified Address',
        steps: [
          { title: 'Order Confirmed & Placed', time: 'Aug 14, 09:30 AM', completed: true },
          { title: 'Handcrafted & Quality Inspected', time: 'Aug 15, 02:15 PM', completed: true },
          { title: 'Dispatched with White-Glove Courier', time: 'Aug 16, 08:45 AM', completed: true },
          { title: 'Out for Local Delivery', time: 'Expected Tomorrow', completed: false },
          { title: 'Delivered & Assembled', time: 'Pending', completed: false }
        ]
      });
    }
  }, [initialOrderId]);

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="Track Your Order"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Track Order' }
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Track Form Box matching screenshot 14 */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EAEAE5] shadow-xs space-y-6">
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl">
            To track your order please enter your <strong className="text-gray-900">Order ID</strong> in the box below and press the <strong>"Track"</strong> button. This was given to you on your receipt and in the confirmation email you should have received.
          </p>

          <form onSubmit={handleTrack} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Order ID *</label>
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Found in your order confirmation email. (e.g. FRN-784920)"
                required
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Billing Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email you used during checkout."
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
              />
            </div>

            <button
              type="submit"
              className="bg-[#163A2B] hover:bg-[#102B20] text-white px-8 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105 inline-flex items-center gap-2"
            >
              <Search className="w-4 h-4" /> Track Order Status
            </button>
          </form>
        </div>

        {/* Tracking Live Result Timeline */}
        {trackingResult && (
          <div className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-[#EAEAE5] shadow-xs space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-6">
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Tracking Information</span>
                <h3 className="text-2xl font-extrabold text-[#163A2B] mt-0.5">Order #{trackingResult.orderId}</h3>
              </div>
              <div className="flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-extrabold px-4 py-1.5 rounded-full">
                <Truck className="w-4 h-4" /> Status: {trackingResult.status}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
              <div>
                <span className="text-gray-400 block font-semibold mb-1">Carrier & Waybill</span>
                <strong className="text-gray-900 block">{trackingResult.carrier}</strong>
                <span className="text-gray-500">{trackingResult.trackingNumber}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold mb-1">Estimated White-Glove Arrival</span>
                <strong className="text-emerald-700 block">{trackingResult.estimatedDelivery}</strong>
              </div>
              <div>
                <span className="text-gray-400 block font-semibold mb-1">Route</span>
                <strong className="text-gray-900 block">{trackingResult.origin} → {trackingResult.destination}</strong>
              </div>
            </div>

            {/* Step Milestones */}
            <div className="pt-6 border-t border-gray-200 space-y-6">
              <h4 className="font-extrabold text-sm text-gray-900">Shipment Milestones</h4>

              <div className="relative pl-6 space-y-6 border-l-2 border-emerald-600">
                {trackingResult.steps.map((step: any, idx: number) => (
                  <div key={idx} className="relative">
                    <span
                      className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 border-white ${
                        step.completed ? 'bg-emerald-600' : 'bg-gray-300'
                      }`}
                    />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h5 className={`font-bold text-xs sm:text-sm ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}>
                        {step.title}
                      </h5>
                      <span className="text-[11px] text-gray-400 font-medium">{step.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      <FeatureBenefits />
    </div>
  );
};
