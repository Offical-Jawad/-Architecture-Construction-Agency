import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useToast } from '../context/ToastContext';

export const Contact: React.FC = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    showToast('Your message has been dispatched! Our design concierge will reply within 24 hours.', 'success', 'Message Sent');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="Contact Us"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Contact Us' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-[#EAEAE5] shadow-xs text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF9F5] text-[#163A2B] flex items-center justify-center mx-auto border border-gray-100">
              <MapPin className="w-6 h-6 text-[#163A2B]" />
            </div>
            <h4 className="font-extrabold text-sm text-gray-900">Flagship Showroom</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              450 Lexington Ave, Suite 1800<br />New York, NY 10017
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#EAEAE5] shadow-xs text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF9F5] text-[#163A2B] flex items-center justify-center mx-auto border border-gray-100">
              <Phone className="w-6 h-6 text-[#163A2B]" />
            </div>
            <h4 className="font-extrabold text-sm text-gray-900">Direct Telephone</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              +1 (800) 456-7890<br />+1 (212) 555-0199
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#EAEAE5] shadow-xs text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF9F5] text-[#163A2B] flex items-center justify-center mx-auto border border-gray-100">
              <Mail className="w-6 h-6 text-[#163A2B]" />
            </div>
            <h4 className="font-extrabold text-sm text-gray-900">Design Concierge</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              concierge@furniro.design<br />support@furniro.com
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#EAEAE5] shadow-xs text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF9F5] text-[#163A2B] flex items-center justify-center mx-auto border border-gray-100">
              <Clock className="w-6 h-6 text-[#163A2B]" />
            </div>
            <h4 className="font-extrabold text-sm text-gray-900">Showroom Hours</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Mon - Sat: 9:00 AM - 8:00 PM<br />Sun: 11:00 AM - 6:00 PM
            </p>
          </div>
        </div>

        {/* Interactive Form & Map Section */}
        <div className="bg-white rounded-3xl border border-[#EAEAE5] overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12">
          
          {/* Form Left (7 cols) */}
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Inquiries & Appointments</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#163A2B]">
                Get In Touch With Our Studio
              </h3>
              <p className="text-xs text-gray-500">
                Whether you need complimentary interior design advice or custom dimensions for a bespoke project, our specialists are ready to help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Smith"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@example.com"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Inquiry Topic</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                  >
                    <option value="">Select Topic</option>
                    <option value="Interior Design Consultation">Interior Design Consultation</option>
                    <option value="Order Tracking & Logistics">Order Tracking & Logistics</option>
                    <option value="Custom Dimensions / Bespoke">Custom Dimensions / Bespoke</option>
                    <option value="Trade & Wholesale Program">Trade & Wholesale Program</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Message *</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your room dimensions, preferred wood tones, or specific questions..."
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                />
              </div>

              <button
                type="submit"
                className="bg-[#163A2B] hover:bg-[#102B20] text-white px-8 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105 inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </div>

          {/* Map / Image Right (5 cols) */}
          <div className="lg:col-span-5 relative bg-[#163A2B] text-white p-8 sm:p-12 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F5B041]">Experience In Person</span>
              <h3 className="text-2xl font-extrabold">Visit Our Design Atelier</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Feel the tactile grain of solid oak tables, test the ergonomic contour of our leather lounge chairs, and review our physical textile fabric swatch library in our naturally lit showroom.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg border border-white/20 my-6">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
                alt="Showroom interior"
                className="w-full h-48 object-cover"
              />
            </div>

            <div className="text-xs text-gray-300 space-y-1">
              <p>Valet parking is available for all showroom guests.</p>
              <p className="text-[#F5B041] font-semibold">Walk-ins and private appointments welcome.</p>
            </div>
          </div>

        </div>

      </div>

      <FeatureBenefits />
    </div>
  );
};
