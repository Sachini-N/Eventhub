import React from 'react';
import { ArrowRight } from 'lucide-react';
import singaporeImage from './assets/singapore-marina-bay.jpg';
import japanImage from './assets/japan-tokyo-tower.jpg';

const LOCATIONS = [
  {
    country: 'Singapore',
    location: 'Marina Bay',
    image: singaporeImage,
    imageAlt: 'Marina Bay Sands and the Singapore skyline across the bay',
  },
  {
    country: 'Japan',
    location: 'Tokyo',
    image: japanImage,
    imageAlt: 'Tokyo Tower overlooking the Tokyo skyline',
  },
];

export default function GlobalInnovationSection() {
  return (
    <section className="home-global-innovation" aria-labelledby="global-innovation-title">
      <div className="wrap">
        <div className="head">
          <h2 id="global-innovation-title">Access to Global Innovation Ecosystems</h2>
          <p>Sample locations</p>
        </div>

        <div className="global-innovation-grid">
          {LOCATIONS.map(({ country, location, image, imageAlt }) => (
            <article className="global-innovation-card" key={country}>
              <img src={image} alt={imageAlt} width="1672" height="941" loading="lazy" decoding="async" />
              <div className="global-innovation-card-body">
                <div>
                  <h3>{country}</h3>
                  <p>{location}</p>
                </div>
                <a className="btn p" href="#contact" aria-label={`Connect with TRACE about ${country}`}>
                  Connect <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
