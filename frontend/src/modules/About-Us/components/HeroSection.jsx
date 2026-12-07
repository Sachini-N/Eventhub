import React from 'react';
import { HERO_DATA } from '../data/aboutData';
import { HeroCampusVisual } from './Visuals';

export default function HeroSection() {
  return (
    <section
      id="about"
      className="bg-gradient-to-b from-[#EDF4FC] via-[#F4F8FE] to-[#EAF2FB] border-b border-slate-100/80 min-h-[600px] lg:min-h-[680px] flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 bg-[#E0F2FE] text-[#0284C7] rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" aria-hidden="true" />
              {HERO_DATA.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F1E36] leading-[1.15] tracking-tight">
              {HERO_DATA.title}
            </h1>
            <p className="text-base sm:text-[17px] font-medium text-[#334155] leading-relaxed max-w-2xl">
              {HERO_DATA.lead}
            </p>
            <p className="text-sm sm:text-[15px] text-slate-500 leading-relaxed max-w-2xl">
              {HERO_DATA.description}
            </p>
          </div>

          {/* Right Campus Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-white/80 bg-slate-200 aspect-[4/3]">
              <HeroCampusVisual />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061529]/90 via-[#061529]/55 to-transparent flex flex-col justify-end p-5">
                <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-emerald-400 mb-1">
                  {HERO_DATA.imageBadge}
                </span>
                <p className="text-sm sm:text-base font-bold text-white">
                  {HERO_DATA.imageCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

