import React from 'react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative flex items-center justify-center min-h-[580px] sm:min-h-[650px] lg:min-h-[700px] xl:min-h-[760px] bg-[#071322] overflow-hidden border-b border-[#e2e8f0]">
      {/* Full-Width Group Photo */}
      <img
        src="/innovation-academy/Untitled design (44).png"
        alt="TRACE Sri Lanka Innovation Academy"
        className="absolute inset-0 w-full h-full object-cover object-[center_28%] select-none z-0"
        loading="eager"
        decoding="async"
      />

      {/* Balanced Contrast Scrims (Keeps group clear & centered text crisp) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071322]/75 via-[#071322]/45 to-[#071322]/85 z-10 pointer-events-none" />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(7, 19, 34, 0.55) 0%, rgba(7, 19, 34, 0.15) 70%, rgba(7, 19, 34, 0.45) 100%)',
        }}
      />

      {/* Centered Hero Copy & Pill Buttons */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full relative z-20 pt-24 pb-16 sm:pb-20">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-5 sm:gap-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[60px] font-black text-white leading-[1.16] tracking-normal drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
            Inspiring Innovation <br />
            Across Sri Lanka
          </h1>

          <p className="text-base sm:text-lg text-slate-100 leading-relaxed tracking-[0.01em] max-w-2xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            Empowering Creative Minds to Transform Innovative Ideas into Sustainable Business Models
            through hands-on prototyping, human-centered design, and high-growth incubation.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#showcase"
              className="px-8 py-4 rounded-full bg-[#006398] hover:bg-[#0284c7] text-white font-extrabold text-xs sm:text-[13px] uppercase tracking-wider shadow-lg shadow-black/40 transition-all hover:-translate-y-0.5"
            >
              EXPLORE INNOVATION
            </a>
            <Link
              to="/programs"
              className="px-8 py-4 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/35 font-extrabold text-xs sm:text-[13px] uppercase tracking-wider shadow-lg shadow-black/30 transition-all hover:-translate-y-0.5"
            >
              EXPLORE PROGRAMS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
