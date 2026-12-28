import React, { useEffect } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { allProjects } from '../data/projects';
import '../index.css';

const PILLAR_PROJECT_SLUGS = {
  'education-talent': ['innovation-academy', 'theory-to-trade'],
  'industry-transformation': ['angel-x'],
  'design-creativity': ['expert-city', 'neo-venture', 'bread-center'],
  'community-hub': ['expert-city', 'podcast'],
  'public-policy-lobbying': ['speakup-sri-lanka'],
};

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

        {matchingProjects.length > 0 && (
          <section className="section">
            <div className="container">
              <div className="projects-grid">
                {matchingProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
