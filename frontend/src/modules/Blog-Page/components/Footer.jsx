import React from 'react';
import TraceFooter from '../../../common/TraceFooter';
import { BLOG_CATEGORIES } from '../data/blogData';

const categoryLabels = { All: 'All Stories', Visit: 'Visits', Session: 'Sessions' };

export default function Footer({ onSelectCategory }) {
  return (
    <TraceFooter
      description="Stories, announcements, partnerships, and ecosystem milestones from TRACE Expert City, Sri Lanka’s premier hub for technology and innovation."
      linkTitle="Categories"
      bottomLinks={<><a href="/about">About Us</a><a href="/projects">Projects</a></>}
    >
      {BLOG_CATEGORIES.map((category) => (
        <li key={category}>
          <button type="button" onClick={() => {
            onSelectCategory(category);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}>
            {categoryLabels[category] ?? category}
          </button>
        </li>
      ))}
    </TraceFooter>
  );
}
