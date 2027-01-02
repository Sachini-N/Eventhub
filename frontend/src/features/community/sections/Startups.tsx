import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Rocket } from 'lucide-react';
import type { Organization } from '../types/organization';
import { OrganizationGrid } from '../components/OrganizationGrid';
import './startups.css';
import '../../../styles/TraceCta.css';

interface StartupsProps {
  organizations: Organization[];
  onCardClick: (org: Organization) => void;
  highlightedSlug?: string | null;
}

export const Startups: React.FC<StartupsProps> = ({
  organizations,
  onCardClick,
  highlightedSlug,
}) => {
  const visibleCount = organizations.length;
  const ctaRef = useRef<HTMLDivElement>(null);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;
    if (!('IntersectionObserver' in window)) {
      setCtaVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCtaVisible(true);
        observer.unobserve(cta);
      }
    }, { threshold: 0.15 });

    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="startups" className="scroll-mt-32 py-12 sm:py-16 bg-trace-surface border-b border-trace-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Description */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-trace-line">
          <div>
            <h2 className="font-heading font-semibold text-2xl sm:text-[28px] text-trace-ink">
              Startups
            </h2>
            <p className="text-sm text-trace-copy mt-1.5 max-w-2xl leading-relaxed">
              Discover innovative startups building new solutions and creating opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-semibold community-sector-chip">
              <Rocket className="w-3.5 h-3.5" />
              <span aria-live="polite">{visibleCount} {visibleCount === 1 ? 'Organization' : 'Organizations'}</span>
            </span>
          </div>
        </div>

        <div id="startup-results">
          <OrganizationGrid
            organizations={organizations}
            onCardClick={onCardClick}
            highlightedSlug={highlightedSlug}
            appendContent={(
              <div
                ref={ctaRef}
                className={`community-startups-cta col-span-2 min-h-[13rem] flex items-center justify-center${ctaVisible ? ' is-visible' : ''}`}
              >
                <a href="/community/startups" className="trace-cta-pill community-cta-pill">
                  <span className="trace-cta-arrow"><ArrowRight size={20} aria-hidden="true" /></span>
                  <span className="trace-cta-label">Access to Startup Directory</span>
                </a>
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
};

