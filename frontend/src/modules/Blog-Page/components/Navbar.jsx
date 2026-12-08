import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BLOG_NAV_LINKS } from '../data/blogData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header id="top" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="https://tracesrilanka.lk/" className="inline-flex items-center group">
          <img
            src="/about-us/trace-logo.png"
            alt="TRACE Sri Lanka"
            className="h-9 w-auto object-contain transition-opacity group-hover:opacity-90"
          />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {BLOG_NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-[15px] font-medium transition-colors whitespace-nowrap ${
                link.active
                  ? 'text-[#0B4F71] font-semibold'
                  : 'text-slate-600 hover:text-[#0F1E36]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block w-[132px] shrink-0" aria-hidden="true" />

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 shadow-lg">
          {BLOG_NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                link.active
                  ? 'bg-sky-50 text-[#0B4F71] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

