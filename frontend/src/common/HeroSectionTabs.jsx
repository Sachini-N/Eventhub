import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
}

export default function HeroSectionTabs({ label, sections, onSelect }) {
  return (
    <div className="trace-hero-section-tabs" role="group" aria-label={label}>
      {sections.map(({ id, targetId = id, to, label: sectionLabel, icon: Icon }) => {
        const Arrow = to ? ArrowRight : ArrowDown;
        const content = (
          <>
            <span className="trace-hero-section-tab-icon" aria-hidden="true"><Icon size={18} /></span>
            <span>{sectionLabel}</span>
            <Arrow className="trace-hero-section-tab-arrow" size={16} aria-hidden="true" />
          </>
        );
        if (to) {
          return <Link key={id} to={to} className="trace-hero-section-tab">{content}</Link>;
        }
        return (
          <button
            key={id}
            type="button"
            className="trace-hero-section-tab"
            aria-controls={targetId}
            onClick={() => {
              onSelect?.(id);
              scrollToSection(targetId);
            }}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
