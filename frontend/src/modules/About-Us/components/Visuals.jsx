import React from 'react';

export function TraceLogo({ className = '' }) {
  return (
    <a href="https://tracesrilanka.lk/" className={`inline-flex items-center group ${className}`}>
      <img
        src="/about-us/trace-logo.png"
        alt="TRACE Sri Lanka"
        className="h-9 w-auto object-contain transition-opacity group-hover:opacity-90"
      />
    </a>
  );
}

export function HeroCampusVisual() {
  return (
    <img
      src="/about-us/hero.jpeg"
      alt="TRACE Expert City heritage campus in Maradana, Colombo 10"
      className="w-full h-full object-cover object-center"
    />
  );
}

export function PillarVisual({ image, title }) {
  return (
    <img
      src={image}
      alt={title}
      loading="lazy"
      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
    />
  );
}

export function ImpactCampusVisual() {
  return (
    <img
      src="/about-us/Trace.png"
      alt="TRACE Expert City brick entrance wall"
      loading="lazy"
      className="w-full h-full object-cover object-center"
    />
  );
}

export function MemberAvatar({ name, image, initials, size = 'md' }) {
  const [failed, setFailed] = React.useState(false);
  const sizeClass = size === 'lg' ? 'w-32 h-32 mb-4' : 'w-28 h-28 sm:w-32 sm:h-32 mb-3.5';

  if (image && !failed) {
    return (
      <div
        className={`${sizeClass} rounded-xl mx-auto bg-slate-100 ring-2 ring-slate-100 group-hover:ring-sky-200 overflow-hidden shadow-md transition-all duration-200`}
      >
        <img
          src={image}
          alt={name || initials}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-xl mx-auto bg-slate-50 text-slate-600 border border-slate-100 flex items-center justify-center`}
    >
      <span className="text-sm font-bold text-slate-600">{initials}</span>
    </div>
  );
}

