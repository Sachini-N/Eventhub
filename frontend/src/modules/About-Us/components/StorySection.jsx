import React from 'react';
import { STORY_DATA } from '../data/aboutData';

export default function StorySection() {
  return (
    <section id="story" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Title */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0B4F71]">
              {STORY_DATA.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#0F1E36] leading-snug tracking-tight">
              {STORY_DATA.title}
            </h2>
            <div className="w-10 h-0.5 bg-[#0B4F71] pt-0.5" aria-hidden="true" />
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-8 space-y-5">
            <p className="text-sm sm:text-base font-semibold text-[#0F1E36] leading-relaxed">
              {STORY_DATA.lead}
            </p>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {STORY_DATA.body}
            </p>
            <blockquote className="bg-[#EEF5FF] border border-[#DBEAFE] rounded-xl p-5 sm:p-6 text-sm text-[#1E3A5F] leading-relaxed font-medium">
              {STORY_DATA.callout}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

