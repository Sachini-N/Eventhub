import React from 'react';
import { Facebook, Globe, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer({ onSelectCategory }) {
  const quickLinks = [
    { label: 'All Stories', category: 'All' },
    { label: 'Visits', category: 'Visit' },
    { label: 'Events', category: 'Events' },
    { label: 'Sessions', category: 'Session' },
    { label: 'Technology', category: 'Technology' },
  ];

  return (
    <footer id="contact" className="bg-[#051120] border-t border-white/10 text-slate-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Left Brand */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <a href="#top" className="inline-flex items-center shrink-0">
                <img
                  src="/about-us/trace-logo.png"
                  alt="TRACE Sri Lanka"
                  className="h-8 w-auto object-contain brightness-0 invert"
                />
              </a>
              <span className="h-6 w-px bg-white/20" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#38BDF8]">
                TRACE BLOG &amp; NEWS
              </span>
            </div>

            <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed max-w-sm">
              Stories, announcements, partnerships, and ecosystem milestones from TRACE
              Expert City—Sri Lanka&apos;s premier hub for technology and innovation.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://tracesrilanka.lk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TRACE on Facebook"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-sky-400/50 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://tracesrilanka.lk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TRACE on Instagram"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-sky-400/50 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/trace-srilanka/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TRACE on LinkedIn"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-sky-400/50 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://tracesrilanka.lk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TRACE Website"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-sky-400/50 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Middle Links */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#38BDF8] mb-5">
              CATEGORIES
            </h3>
            <ul className="space-y-3 text-xs sm:text-[13px] text-slate-300">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(item.category);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#38BDF8] mb-5">
              CONTACT
            </h3>
            <div className="space-y-4 text-xs sm:text-[13px] text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <p className="font-semibold text-white">TRACE Expert City</p>
                  <p className="text-slate-400">Maradana,</p>
                  <p className="text-slate-400">Colombo 10.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a href="tel:+94706706791" className="text-slate-300 hover:text-white transition-colors">
                  +94 70 670 6791
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a href="mailto:connect@trace.lk" className="text-slate-300 hover:text-white transition-colors">
                  connect@trace.lk
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>
            © 2026 TRACE Sri Lanka (Technologically Re-Awakening Culture of Excellence).
            All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            <a href="/about" className="hover:text-slate-200 transition-colors">
              About Us
            </a>
            <span aria-hidden="true">•</span>
            <a href="/projects" className="hover:text-slate-200 transition-colors">
              Projects
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

