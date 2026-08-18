import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, Twitter, Instagram, Youtube, Linkedin, 
  Phone, Mail, MapPin, Clock, ChevronDown, ChevronRight,
  ShieldCheck, Truck, RotateCcw, Headphones
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full">
      {/* Top Value Proposition Bar */}
      <div className="bg-[#102B20] text-gray-300 py-6 border-b border-[#234F3A] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#234F3A] flex items-center justify-center text-[#F5B041] shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-xs sm:text-sm">Free Delivery</h5>
              <p className="text-[11px] text-gray-400">On all orders over $150</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#234F3A] flex items-center justify-center text-[#F5B041] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-xs sm:text-sm">Secure Payment</h5>
              <p className="text-[11px] text-gray-400">100% encrypted & safe</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#234F3A] flex items-center justify-center text-[#F5B041] shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-xs sm:text-sm">30-Day Returns</h5>
              <p className="text-[11px] text-gray-400">Hassle-free guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#234F3A] flex items-center justify-center text-[#F5B041] shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-xs sm:text-sm">24/7 Support</h5>
              <p className="text-[11px] text-gray-400">Dedicated assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dark Green Footer Section */}
      <div className="bg-[#163A2B] text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info & Socials */}
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-full bg-white text-[#163A2B] flex items-center justify-center font-extrabold text-lg shadow-sm transition-transform group-hover:scale-105">
                F
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">
                Furniture<span className="text-[#F5B041]">.</span>
              </span>
            </Link>
            <p className="text-gray-300 text-xs sm:text-[13px] leading-relaxed max-w-xs">
              Crafted comfort, quality materials, and enduring design. Modern living solutions tailored for luxury and daily comfort.
            </p>
            
            {/* Social Icons (FontAwesome / Lucide SVG Icons) */}
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
                { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
                { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
                { name: 'YouTube', icon: Youtube, href: 'https://youtube.com' },
                { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' }
              ].map((s) => {
                const IconComponent = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-full bg-[#234F3A] hover:bg-[#F5B041] hover:text-[#163A2B] text-white flex items-center justify-center transition-all hover:scale-110 shadow-xs"
                    aria-label={s.name}
                    title={s.name}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Company Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm tracking-wide border-b border-[#234F3A] pb-2">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-300">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Blog', path: '/blog' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'Career', path: '/about' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="flex items-center gap-1.5 hover:text-[#F5B041] transition-colors group">
                    <ChevronRight className="w-3 h-3 text-[#F5B041]/60 group-hover:text-[#F5B041] group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Services */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm tracking-wide border-b border-[#234F3A] pb-2">
              Customer Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-300">
              {[
                { name: 'My Orders', path: '/orders' },
                { name: 'My Account', path: '/account' },
                { name: 'Track Your Order', path: '/track-order' },
                { name: 'Return Policy', path: '/return-policy' },
                { name: 'FAQ', path: '/faq' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="flex items-center gap-1.5 hover:text-[#F5B041] transition-colors group">
                    <ChevronRight className="w-3 h-3 text-[#F5B041]/60 group-hover:text-[#F5B041] group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Information */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm tracking-wide border-b border-[#234F3A] pb-2">
              Our Information
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-gray-300">
              {[
                { name: 'Privacy Policy', path: '/privacy-policy' },
                { name: 'User Terms & Condition', path: '/terms' },
                { name: 'Return Policy', path: '/return-policy' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="flex items-center gap-1.5 hover:text-[#F5B041] transition-colors group">
                    <ChevronRight className="w-3 h-3 text-[#F5B041]/60 group-hover:text-[#F5B041] group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm tracking-wide border-b border-[#234F3A] pb-2">
              Contact Info
            </h4>
            <div className="space-y-3 text-xs sm:text-[13px] text-gray-300">
              <div className="flex items-center gap-2.5 text-gray-200">
                <div className="w-7 h-7 rounded-lg bg-[#234F3A] flex items-center justify-center text-[#F5B041] shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <a href="tel:+0123456789" className="hover:text-[#F5B041] transition-colors font-medium">
                  +0123-456-789
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-gray-200">
                <div className="w-7 h-7 rounded-lg bg-[#234F3A] flex items-center justify-center text-[#F5B041] shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <a href="mailto:example@gmail.com" className="hover:text-[#F5B041] transition-colors font-medium">
                  example@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-gray-300 leading-relaxed">
                <div className="w-7 h-7 rounded-lg bg-[#234F3A] flex items-center justify-center text-[#F5B041] shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>8502 Preston Rd. Inglewood, Maine 98380</span>
              </div>

              <div className="flex items-center gap-2.5 text-gray-300">
                <div className="w-7 h-7 rounded-lg bg-[#234F3A] flex items-center justify-center text-[#F5B041] shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <span className="text-[12px]">Mon - Sat: 9:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Yellow/Gold Sub-Footer */}
      <div className="bg-[#F5B041] text-[#163A2B] py-3.5 px-4 sm:px-6 lg:px-8 font-medium text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-semibold text-center sm:text-left">
            Copyright © 2026 Furniture. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-1 hover:opacity-80 transition-opacity font-semibold">
              English <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button className="flex items-center gap-1 hover:opacity-80 transition-opacity font-semibold">
              USD <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
