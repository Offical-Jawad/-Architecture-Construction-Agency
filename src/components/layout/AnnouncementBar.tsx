import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, X, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="bg-[#163A2B] text-white text-xs sm:text-[13px] py-2 px-4 border-b border-[#1E4D39]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="hidden md:flex items-center gap-2 text-gray-300">
          <Phone className="w-3.5 h-3.5 text-[#F5B041]" />
          <span>Call Us : <strong className="text-white hover:text-[#F5B041] transition-colors"><a href="tel:+123456789">+123-456-789</a></strong></span>
        </div>

        <div className="flex items-center gap-1.5 text-center">
          <span className="text-gray-200">Sign up and <span className="text-[#F5B041] font-semibold">GET 25% OFF</span> for your first order.</span>
          <Link to="/register" className="text-[#F5B041] underline hover:text-white transition-colors font-medium ml-1">
            Sign up now
          </Link>
        </div>

        <div className="flex items-center gap-4 text-gray-300">
          <div className="flex items-center gap-2.5">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-5 h-5 flex items-center justify-center text-gray-300 hover:text-[#F5B041] transition-all hover:scale-110" 
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-5 h-5 flex items-center justify-center text-gray-300 hover:text-[#F5B041] transition-all hover:scale-110" 
              aria-label="Twitter"
              title="Twitter / X"
            >
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-5 h-5 flex items-center justify-center text-gray-300 hover:text-[#F5B041] transition-all hover:scale-110" 
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-5 h-5 flex items-center justify-center text-gray-300 hover:text-[#F5B041] transition-all hover:scale-110" 
              aria-label="YouTube"
              title="YouTube"
            >
              <Youtube className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-5 h-5 flex items-center justify-center text-gray-300 hover:text-[#F5B041] transition-all hover:scale-110" 
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white p-0.5 ml-1 transition-colors"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
