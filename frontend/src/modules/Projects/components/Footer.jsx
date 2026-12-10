import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import TraceFooter from '../../../common/TraceFooter';
import { projects } from '../data/projects';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    body: 'This showcase website presents public information on TRACE Sri Lanka projects and initiatives. Any contact inquiries entered in project modals operate locally in your browser unless you choose to email our coordination desk directly.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'Project descriptions, programme details, and initiative highlights on this portal are provided for informational purposes by TRACE Sri Lanka (Technologically Re-Awakening Culture of Excellence).',
  },
};

export function Footer() {
  const [legalModal, setLegalModal] = useState(null);

  return (
    <>
      <TraceFooter
        description="Showcasing TRACE Sri Lanka’s flagship projects and initiatives, uniting technology parks, startup investment, R&D grants, food-tech labs, university incubators, career readiness, and policy advocacy."
        linkTitle="Our Projects"
        bottomLinks={(
          <>
            <button type="button" onClick={() => setLegalModal('privacy')}>Privacy Policy</button>
            <button type="button" onClick={() => setLegalModal('terms')}>Terms of Service</button>
          </>
        )}
      >
        {projects.map((project) => (
          <li key={project.id}><Link to={`/projects/${project.slug}`}>{project.name}</Link></li>
        ))}
      </TraceFooter>

      {legalModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="section-label" style={{ marginBottom: '4px' }}>
                  TRACE Sri Lanka
                </span>
                <h3 id="legal-modal-title" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                  {LEGAL_COPY[legalModal].title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
              {LEGAL_COPY[legalModal].body}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

