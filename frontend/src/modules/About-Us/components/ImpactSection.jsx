import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMPACT_DATA } from '../data/aboutData';
import { ImpactCampusVisual } from './Visuals';

export default function ImpactSection({ onExploreFacilities }) {
  return (
    <section id="ecosystem" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-trace-line aspect-[4/3] bg-trace-surface">
              <ImpactCampusVisual />
            </div>
          </div>

          {/* Right Stats & Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-trace-royal mb-2">
                {IMPACT_DATA.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-trace-ink leading-snug tracking-tight">
                {IMPACT_DATA.title}
              </h2>
            </div>

            {/* 3 Stat Tiles */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {IMPACT_DATA.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-trace-surface border border-trace-line rounded-xl p-3.5 sm:p-4 shadow-sm"
                >
                  <div className="text-lg sm:text-2xl font-extrabold text-trace-royal tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-trace-muted mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-sm sm:text-[15px] text-trace-copy leading-relaxed">
              {IMPACT_DATA.description}
            </p>

            <div>
              <button
                type="button"
                onClick={onExploreFacilities}
                className="inline-flex items-center gap-2 bg-trace-ink hover:bg-trace-dark-surface text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-lg transition-colors shadow-sm"
              >
                {IMPACT_DATA.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

