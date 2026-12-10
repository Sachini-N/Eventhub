import React from 'react';
import traceLogo from '../../../TRACE_Complete_Branding/assets/logos/svg/trace-logo-white.svg';
import './trace-footer.css';

const quickLinks = [
  { label: 'Explore Spaces', href: '/spaces', tab: 'venues-page' },
  { label: 'Upcoming Events', href: '/events/upcoming', tab: 'upcoming' },
  { label: 'Past Events Archive', href: '/events/past', tab: 'past' },
  { label: 'TRACE Community', href: '/community' },
  { label: 'Innovation Academy', href: '/innovation-academy' },
];

const socialLinks = [
  { label: 'Facebook', icon: 'facebook-f', href: 'https://www.facebook.com/TRACE.SL.info' },
  { label: 'Twitter', icon: 'twitter', href: 'https://twitter.com/trace_srilanka' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/trace_srilanka/' },
  { label: 'LinkedIn', icon: 'linkedin-in', href: 'https://www.linkedin.com/company/trace-sri-lanka/' },
];

const eventPhones = [
  { label: '+94 70 670 6791', href: 'tel:+94 70 670 6791' }
];

export default function TraceFooter({
  id = 'contact',
  description = 'Sri Lanka’s premier technology & innovation hub. Fostering tech entrepreneurs, innovation events, and world-class developer communities.',
  linkTitle = 'Quick Links',
  children,
  bottomLinks,
  copyrightNote,
  phoneNumbers = eventPhones,
  onEventNavigate,
}) {
  const navigateEvent = (event, tab) => {
    if (!onEventNavigate || !tab || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onEventNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id={id} className="trace-brand-footer trace-footer">
      <div className="trace-footer__inner">
        <div className="trace-footer__columns">
          <div>
            <img src={traceLogo} width="112" height="66" alt="TRACE Sri Lanka" className="trace-footer__logo" loading="lazy" decoding="async" />
            <p className="trace-footer__description">The future is you. {description}</p>
          </div>

          <div>
            <h2 className="trace-footer__heading">Contact</h2>
            <address className="trace-footer__contact">
              <strong></strong>
              <span>Bay 07, TRACE Expert City, Maradana Road,</span>
              <span>Colombo 10, Sri Lanka.</span>
              <div className="trace-footer__phones">
                {phoneNumbers.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
              </div>
              <a href="mailto:connect@trace.lk">connect@trace.lk</a>
            </address>
          </div>

          <nav aria-label={linkTitle}>
            <h2 className="trace-footer__heading">{linkTitle}</h2>
            <ul className="trace-footer__links">
              {children ?? quickLinks.map(({ href, label, tab }) => (
                <li key={href}><a href={href} onClick={(event) => navigateEvent(event, tab)}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="trace-footer__social">
          <span>Follow Us</span>
          <div className="trace-footer__icons">
            {socialLinks.map(({ label, icon, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`TRACE Sri Lanka on ${label}`}>
                <i className={`fa-brands fa-${icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="trace-footer__bottom">
          <p>© {new Date().getFullYear()} TRACE Sri Lanka{copyrightNote && ` ${copyrightNote}`}. All rights reserved. · <a href="https://www.trace.lk">www.trace.lk</a></p>
          {bottomLinks && <div className="trace-footer__bottom-links">{bottomLinks}</div>}
        </div>
      </div>
    </footer>
  );
}
