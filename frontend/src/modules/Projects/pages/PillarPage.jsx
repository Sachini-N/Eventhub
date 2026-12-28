import React from 'react';
import '../index.css';

export default function PillarPage({ title }) {
  const split = title.lastIndexOf(' ');
  return (
    <main className="projects-app">
      <div className="page-shell">
        <header className="project-header">
          <div className="container">
            <h1 className="project-header-title">
              {title.slice(0, split)} <span className="gradient-accent">{title.slice(split + 1)}</span>
            </h1>
          </div>
        </header>
      </div>
    </main>
  );
}
