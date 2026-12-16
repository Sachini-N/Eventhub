import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { expertCityOfferings } from '../data/expertCityOfferings';
import { DynamicIcon } from './IconMap';
import './ExpertCityDetails.css';

export function ExpertCityHero({ project }) {
  return (
    <h1 className="expert-city-hero">
      <img
        className="expert-city-hero-photo"
        src={project.detailImage || project.image}
        alt="TRACE Expert City"
        decoding="async"
        fetchPriority="high"
      />
    </h1>
  );
}

function OfferingCard({ item: { name, description, href } }) {
  const Card = href ? 'a' : 'article';

  return (
    <Card className="expert-city-offering" href={href}>
      <div className="expert-city-offering-media" aria-hidden="true" />
      <div className="expert-city-offering-copy">
        <h4>{name}{href && <ArrowUpRight size={17} aria-hidden="true" />}</h4>
        <p>{description}</p>
      </div>
    </Card>
  );
}

export function ExpertCityOfferings() {
  return (
    <section className="expert-city-directory" id="expert-city-offerings" aria-labelledby="expert-city-offerings-title" tabIndex={-1}>
      <header className="expert-city-directory-header">
        <h2 id="expert-city-offerings-title">Experience at TRACE Expert City</h2>
        <nav className="expert-city-jump-links" aria-label="Explore Expert City services">
          {expertCityOfferings.map(({ id, title, icon }) => (
            <a href={`#${id}`} key={id}>
              <span className="expert-city-jump-icon"><DynamicIcon name={icon} size={19} /></span>
              <span>{title}</span>
              <ArrowDown className="expert-city-jump-arrow" size={16} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </header>

      <div className="expert-city-groups">
        {expertCityOfferings.map(({ id, title, icon, items }) => (
          <section className="expert-city-group" id={id} aria-labelledby={`${id}-title`} tabIndex={-1} key={id}>
            <header>
              <span className="expert-city-icon"><DynamicIcon name={icon} size={23} /></span>
              <h3 id={`${id}-title`}>{title}</h3>
            </header>
            <div className="expert-city-offerings">
              {items.map((item) => <OfferingCard item={item} key={item.name} />)}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
