import React from 'react';
import { footerLinks } from '../data/mockData';
import { Globe, ChevronDown } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#FAF1ED] border-t border-gray-200">
      {/* Main Footer */}
      <div className="max-w-[1280px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-1.5 mb-4">
              <svg width="24" height="24" viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="16" fill="#34E0A1" />
                <circle cx="11" cy="15" r="4" fill="white" />
                <circle cx="21" cy="15" r="4" fill="white" />
                <circle cx="11" cy="15" r="2" fill="#1A1A1A" />
                <circle cx="21" cy="15" r="2" fill="#1A1A1A" />
                <path d="M8 22 Q16 28 24 22" stroke="#F2B203" strokeWidth="2" fill="none" />
              </svg>
              <span className="text-lg font-bold text-gray-900">tripadvisor</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Plan your perfect trip with millions of traveler reviews,
              photos, and maps from Tripadvisor.
            </p>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-white transition-colors">
                <Globe size={14} />
                English
                <ChevronDown size={14} />
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-white transition-colors">
                $ USD
                <ChevronDown size={14} />
              </button>
            </div>
          </div>

          {/* About Column */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">About Tripadvisor</h4>
            <ul className="space-y-2.5">
              {footerLinks.about.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-sm text-gray-600 hover:text-black hover:underline transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5">
              {footerLinks.explore.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-sm text-gray-600 hover:text-black hover:underline transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Column */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Do Business With Us</h4>
            <ul className="space-y-2.5">
              {footerLinks.business.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-sm text-gray-600 hover:text-black hover:underline transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            {/* App Download */}
            <div className="mt-6">
              <h4 className="font-bold text-gray-900 mb-3 text-sm">Get the app</h4>
              <div className="flex gap-2">
                <button className="bg-black text-white text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 hover:bg-gray-800 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  App Store
                </button>
                <button className="bg-black text-white text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 hover:bg-gray-800 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302c.452.346.452 1.034 0 1.38l-2.302 2.302L15.6 12l2.098-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.635-8.635z"/>
                  </svg>
                  Google Play
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-[1280px] mx-auto px-4 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500">
              © 2025 Tripadvisor LLC All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#" className="text-xs text-gray-500 hover:text-black transition-colors">Terms of Use</a>
              <a href="#" className="text-xs text-gray-500 hover:text-black transition-colors">Privacy and Cookies Statement</a>
              <a href="#" className="text-xs text-gray-500 hover:text-black transition-colors">Cookie Consent</a>
              <a href="#" className="text-xs text-gray-500 hover:text-black transition-colors">Site Map</a>
              <a href="#" className="text-xs text-gray-500 hover:text-black transition-colors">How the site works</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
