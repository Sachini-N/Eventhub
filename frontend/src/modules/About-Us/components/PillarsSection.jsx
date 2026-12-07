import React from 'react';
import {
  ArrowRight,
  GraduationCap,
  Palette,
  Rocket,
  Share2,
  Users,
} from 'lucide-react';
import { PILLARS_DATA } from '../data/aboutData';
import { PillarVisual } from './Visuals';

const ICON_MAP = {
  accelerators: Rocket,
  education: GraduationCap,
  industry: Share2,
  design: Palette,
  community: Users,
};

const BADGE_CLASSES = {
  sky: 'bg-sky-50 text-sky-600 border-sky-100',
  emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  'sky-soft': 'bg-sky-50 text-sky-600 border-sky-100',
  'blue-dark': 'bg-[#0284C7] text-white border-[#0284C7]',
};

export default function PillarsSection() {
  return (
    <section id="pillars" className="bg-[#F8FAFC] py-16 sm:py-24 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F1E36] tracking-tight">
            {PILLARS_DATA.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 md:text-right">
            {PILLARS_DATA.subtitle}
          </p>
        </div>

        {/* 3 + 2 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS_DATA.items.map((pillar) => {
            const Icon = ICON_MAP[pillar.visualType] || Rocket;
            const badgeClass = BADGE_CLASSES[pillar.accent] || BADGE_CLASSES.sky;

            if (pillar.featured) {
              return (
                <article
                  key={pillar.id}
                  className="group md:col-span-2 bg-[#07182E] text-white rounded-2xl p-6 shadow-md border border-[#122847] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="h-44 sm:h-48 rounded-xl overflow-hidden mb-5 bg-[#0F294A]">
                      <PillarVisual image={pillar.image} title={pillar.title} />
                    </div>
                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-4 ${badgeClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={pillar.id}
                className="group bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
              >
                <div>
                  <div className="h-40 rounded-xl overflow-hidden mb-5 bg-slate-100">
                    <PillarVisual image={pillar.image} title={pillar.title} />
                  </div>
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-4 ${badgeClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F1E36] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                {pillar.showLearnMore && (
                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

