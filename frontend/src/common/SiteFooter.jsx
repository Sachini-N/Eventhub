import React from 'react';
import { PRIVACY_HREF, TERMS_HREF } from './navigation';
import TraceFooter from './TraceFooter';

const EXPLORE_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Innovation Academy', href: '/innovation-academy' },
  { label: 'Events & Spaces', href: '/events' },
  { label: 'Community', href: '/community' },
  { label: 'Blog & News', href: '/blog' },
];

export default function SiteFooter() {
  return (
    <TraceFooter
      id="contact"
      description="TRACE Sri Lanka is the country’s largest innovation ecosystem, connecting entrepreneurs, startups, corporates and partners from TRACE Expert City."
      linkTitle="Explore"
      bottomLinks={(
        <>
          <a href={TERMS_HREF}>Terms and Conditions</a>
          <a href={PRIVACY_HREF}>Privacy Policy</a>
        </>
      )}
    >
      {EXPLORE_LINKS.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
    </TraceFooter>
  );
}
