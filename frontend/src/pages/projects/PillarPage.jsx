import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { ProjectCard } from '../../features/projects/components/ProjectCard';
import { allProjects } from '../../features/projects/data/projects';
import eventsPillarImage from '../../features/projects/assets/events-pillar.jpg';
import innomentisLogo from '../../features/projects/assets/innomentis-logo.png';
import '../../features/projects/index.css';

const PILLAR_PROJECT_SLUGS = {
  'education-talent': ['theory-to-trade', 'innovation-academy'],
  'industry-transformation': ['innovation-academy'],
  'design-creativity': ['expert-city', 'neo-venture', 'bread-center'],
  'community-hub': ['expert-city', 'podcast'],
  'public-policy-lobbying': ['speakup-sri-lanka'],
};

const INDUSTRY_PILLAR_CARDS = [
  {
    name: 'Good Life X',
    category: 'Industry & Business',
    image: '/community/corporate/goodlifex.png',
    description: 'A sustainable business accelerator and circular economy hub supporting innovative ventures.',
    href: 'https://www.goodlifex.com/',
    external: true,
  },
  {
    name: 'Centre for Smart Future',
    category: 'Industry & Business',
    image: '/community/partner-logos/centre-for-smart-future.jpg',
    description: 'An interdisciplinary research and policy centre supporting sustainable and inclusive growth.',
    href: '/community#startups',
  },
  {
    name: 'PMS',
    category: 'Industry & Business',
    image: '/community/corporate/pms.png',
    description: 'A corporate partner connected with the TRACE Sri Lanka innovation ecosystem.',
    href: 'https://praxismagnus.com/',
    external: true,
  },
  {
    name: 'Innomentis',
    category: 'Industry & Business',
    image: innomentisLogo,
    description: 'Insight. Innovate. Real Impact.',
    href: 'https://innomentisconsulting.com/',
    external: true,
  },
];

function IndustryPillarCard({ item }) {
  return (
    <a
      className="project-card"
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      aria-label={`View ${item.name}`}
    >
      <div className="project-card-media" style={{ background: '#f8f9fd', padding: '1rem' }}>
        <img
          src={item.image}
          alt={`${item.name} logo`}
          className="project-card-img"
          style={{ objectFit: 'contain' }}
          loading="lazy"
          decoding="async"
        />
        <span className="project-card-badge">{item.category}</span>
      </div>
      <div className="project-card-body">
        <h2 className="project-card-title">{item.name}</h2>
        <p className="project-card-desc">{item.description}</p>
        <div className="project-card-footer">
          <span className="view-project-link">
            <span>Explore {item.name}</span>
            <ArrowRight size={17} className="view-project-arrow" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}

function EventsPillarCard() {
  return (
    <a className="project-card" href="/events" aria-label="View TRACE events">
      <div className="project-card-media">
        <img
          src={eventsPillarImage}
          alt="TRACE Events collage"
          className="project-card-img"
          loading="lazy"
          decoding="async"
        />
        <div className="project-card-overlay" />
        <span className="project-card-badge">TRACE Community</span>
      </div>
      <div className="project-card-body">
        <h2 className="project-card-title">Events</h2>
        <p className="project-card-desc">Explore upcoming and past events from the TRACE community.</p>
        <div className="project-card-footer">
          <span className="view-project-link">
            <span>View Events</span>
            <ArrowRight size={17} className="view-project-arrow" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function PillarPage({ pillarId, title, description }) {
  const split = title.lastIndexOf(' ');
  const slugs = PILLAR_PROJECT_SLUGS[pillarId] || [];
  const projectsBySlug = new Map(allProjects.map((project) => [project.slug, project]));
  const matchingProjects = slugs
    .map((slug) => projectsBySlug.get(slug))
    .filter(Boolean)
    .map((project) =>
      project.href || project.externalUrl
        ? project
        : { ...project, href: `/projects/${project.slug}` }
    );

  useEffect(() => {
    document.title = `${title} | TRACE Sri Lanka`;
  }, [title]);

  return (
    <main className="projects-app">
      <div className="page-shell">
        <header className="project-header">
          <div className="container">
            <h1 className="project-header-title">
              {title.slice(0, split)} <span className="gradient-accent">{title.slice(split + 1)}</span>
            </h1>
            {description && <p className="project-header-subtitle">{description}</p>}
          </div>
        </header>

        {(matchingProjects.length > 0 || (pillarId === 'industry-transformation' && INDUSTRY_PILLAR_CARDS.length > 0) || pillarId === 'community-hub') && (
          <section className="projects-section">
            <div className="container">
              <div className="projects-grid">
                {pillarId === 'industry-transformation'
                  ? (
                    <>
                      {matchingProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
                      {INDUSTRY_PILLAR_CARDS.map((item) => <IndustryPillarCard key={item.name} item={item} />)}
                    </>
                  )
                  : pillarId === 'community-hub'
                    ? (
                      <>
                        <EventsPillarCard />
                        {matchingProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
                      </>
                    )
                    : matchingProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
