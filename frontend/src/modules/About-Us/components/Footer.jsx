import React from 'react';
import { Facebook, Globe, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { FOOTER_ABOUT_LINKS, FOOTER_CONTACT } from '../data/aboutData';

export default function Footer() {
  return (
    <footer id="contact"
      id="footer"
      className="bg-[#051120] border-t border-white/10 text-slate-300 pt-14 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Left Column: Brand + About Summary + 4 Social Icons */}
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
                ABOUT TRACE SRI LANKA
              </span>
            </div>

            <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed max-w-sm">
              Established in 2013 in Maradana, Colombo, TRACE Sri Lanka is the catalyst
              for the nation&apos;s technology renaissance—uniting government, academia,
              enterprises, and startups in one innovation ecosystem.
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

          {/* Middle Column: About Us Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#38BDF8] mb-5">
              ABOUT US
            </h3>
            <ul className="space-y-3 text-xs sm:text-[13px] text-slate-300">
              {FOOTER_ABOUT_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Contact */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#38BDF8] mb-5">
              CONTACT
            </h3>
            <div className="space-y-4 text-xs sm:text-[13px] text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <p className="font-semibold text-white">{FOOTER_CONTACT.organization}</p>
                  <p className="text-slate-400">{FOOTER_CONTACT.addressLine1}</p>
                  <p className="text-slate-400">{FOOTER_CONTACT.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a
                  href={`tel:${FOOTER_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {FOOTER_CONTACT.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <a
                  href={`mailto:${FOOTER_CONTACT.email}`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {FOOTER_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>
            © 2026 TRACE Sri Lanka (Technologically Re-Awakening Culture of Excellence).
            All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            <a href="#footer" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </a>
            <span aria-hidden="true">•</span>
            <a href="#footer" className="hover:text-slate-200 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

