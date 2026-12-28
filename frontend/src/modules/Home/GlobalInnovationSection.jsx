import React from 'react';
import swedenImage from './assets/sweden-visit.jpg';
import indiaImage from './assets/india-visit.jpg';
import dubaiImage from './assets/dubai-visit.jpg';
import nepalImage from './assets/nepal-visit.jpg';
import germanyImage from './assets/germany-visit.jpg';

const LOCATIONS = [
  {
    country: 'Germany',
    description: 'Exploring technology partnerships and startup exchanges with a German parliamentary delegation.',
    image: germanyImage,
    imageAlt: 'German delegates in and beside an electric three-wheeler at TRACE Expert City',
    width: 2048,
    height: 1152,
  },
  {
    country: 'Sweden',
    description: 'Connecting Swedish researchers and startups with Sri Lanka’s innovation ecosystem.',
    image: swedenImage,
    imageAlt: 'Swedish visitors and the TRACE team outside a brick building at Expert City',
    width: 1280,
    height: 914,
  },
  {
    country: 'India',
    description: 'Connecting Sri Lankan startups with India’s technology and innovation ecosystem.',
    image: indiaImage,
    imageAlt: 'Attendees seated around a presentation area with the Indian flag on display',
    width: 1344,
    height: 756,
  },
  {
    country: 'Dubai',
    description: 'Helping Sri Lankan businesses explore opportunities to expand into Dubai.',
    image: dubaiImage,
    imageAlt: 'Two people shaking hands between TRACE banners',
    width: 1280,
    height: 791,
  },
  {
    country: 'Nepal',
    description: 'Sharing ideas and exploring partnerships with Nepal’s startup community.',
    image: nepalImage,
    imageAlt: 'A group posing outside a brick building',
    width: 1600,
    height: 1068,
  },
];

export default function GlobalInnovationSection() {
  return (
    <section className="home-global-innovation" aria-labelledby="global-innovation-title">
      <div className="wrap">
        <div className="head">
          <h2 id="global-innovation-title">Access to Global Innovation Ecosystems</h2>
        </div>

        <div className="home-photo-grid">
          {LOCATIONS.map(({ country, description, image, imageAlt, width, height }) => (
            <article className="home-photo-card" key={country}>
              <img src={image} alt={imageAlt} width={width} height={height} loading="lazy" decoding="async" />
              <div className="home-photo-card-body">
                <div>
                  <h3>{country}</h3>
                  <p>{description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
