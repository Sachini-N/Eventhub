import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Facebook,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Phone,
  Rocket,
  Share2,
  Users,
} from 'lucide-react';
import { PILLARS_DATA } from '../About-Us/data/aboutData';
import './index.css';

const PILLAR_ICON_MAP = {
  accelerators: Rocket,
  education: GraduationCap,
  industry: Share2,
  design: Palette,
  community: Users,
};

const NAV_LINKS = [
  { key: 'home', label: 'Home', href: '/home' },
  { key: 'about', label: 'About', href: '/about' },
  { key: 'projects', label: 'Projects', href: '/projects' },
  { key: 'academy', label: 'Innovation Academy', href: '/innovation-academy' },
  { key: 'events', label: 'Events', href: '/events' },
  { key: 'spaces', label: 'Spaces', href: '/spaces' },
  { key: 'community', label: 'Community', href: '/community' },
  { key: 'blog', label: 'Blog', href: '/blog' },
];

export function TraceNavbar({ activeKey = 'home', contactHref = '#contact' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="trace-header" id="top">
      <div className="nav nav-wrap">
        <a className="logo" href="/home">
          <img src="/about-us/trace-logo.png" alt="TRACE Sri Lanka" />
        </a>
        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'open' : ''}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={link.key === activeKey ? 'active' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mobile-only-contact">
              <a
                href={contactHref}
                className="nav-contact-btn"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <a href={contactHref} className="nav-contact-btn desktop-only-contact">
          Contact
        </a>
      </div>
    </header>
  );
}

const STATS = [
  {
    n: 2500,
    suffix: '+',
    label: 'Expert Community',
    icon: 'M16 11a4 4 0 1 0-8 0M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  },
  {
    n: 300,
    suffix: '+',
    label: 'Startups',
    icon: 'M12 3c3 2 5 5 5 9l-2 3H9l-2-3c0-4 2-7 5-9zM9 18l-2 3M15 18l2 3M12 9v.01',
  },
  {
    n: 50,
    suffix: '+',
    label: 'Corporates',
    icon: 'M4 21V7l8-4 8 4v14M9 21v-5h6v5M9 10h.01M15 10h.01M9 13h.01M15 13h.01',
  },
  {
    n: 60,
    suffix: '+',
    label: 'National & International Partnerships',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  },
  {
    n: 16,
    suffix: '',
    label: 'Locations',
    icon: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  },
  {
    n: 500,
    suffix: '+',
    label: 'Researchers',
    icon: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M8 15h8',
  },
  {
    n: 28,
    suffix: '',
    label: 'Connected Universities',
    icon: 'M22 10l-10-5-10 5 10 5 10-5zM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5',
  },
  {
    n: 40,
    suffix: '+',
    label: 'Investors',
    icon: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  },
  {
    n: 15,
    suffix: '+',
    label: 'Annual Events',
    icon: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  },
  {
    prefix: '$',
    n: 120,
    suffix: 'M',
    label: 'Ecosystem Revenue',
    icon: 'M3 3v18h18M7 16l4-4 4 4 5-6',
  },
  {
    prefix: 'LKR ',
    n: 150,
    suffix: 'M+',
    label: 'Direct Revenue to Government',
    icon: 'M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M3 11l9-6 9 6',
  },
  {
    n: 3,
    suffix: 'Billion+',
    label: 'Indirect Income to Government',
    icon: 'M12 2a10 10 0 1 0 10 10H12V2zM20.5 7A10 10 0 0 0 15 2.5V8h5.5z',
  },
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/trace-sri-lanka/' },
  { label: 'Facebook', href: 'https://www.facebook.com/tracesrilanka/' },
  { label: 'Instagram', href: 'https://www.instagram.com/tracesrilanka/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@tracesrilanka' },
];

const FOOTER_EXPLORE = [
  { label: 'About Us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Innovation Academy', href: '/innovation-academy' },
  { label: 'Events & Spaces', href: '/events' },
  { label: 'Community', href: '/community' },
  { label: 'Blog & News', href: '/blog' },
];

export default function App() {
  const [counts, setCounts] = useState(() => STATS.map(() => 0));
  const rootRef = useRef(null);
  const animatedRefs = useRef(new Set());

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const animateStat = (idx, target) => {
      if (animatedRefs.current.has(idx)) return;
      animatedRefs.current.add(idx);
      const t0 = performance.now();
      const duration = 1600;
      const step = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        const val = Math.round(target * eased);
        setCounts((prev) => {
          if (prev[idx] === val) return prev;
          const next = [...prev];
          next[idx] = val;
          return next;
        });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const revealEls = Array.from(root.querySelectorAll('.rv'));
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 5) * 70}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          const statIndex = entry.target.getAttribute('data-stat-idx');
          if (statIndex !== null) {
            const idx = Number(statIndex);
            if (!Number.isNaN(idx) && STATS[idx]) {
              animateStat(idx, STATS[idx].n);
            }
          }
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.05 }
    );

    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="home-page" ref={rootRef}>
      <TraceNavbar activeKey="home" contactHref="#contact" />

      <main id="home">
        <section className="hero">
          <div className="wrap">
            <div className="hero-content">
              <h1 className="rv">
                Sri Lanka’s Largest <em>Innovation</em> Ecosystem
              </h1>
              <p className="lead rv">
                Establishing Sri Lanka as a leading hub for technology and innovation in the region
              </p>
              <div className="cta rv">
                <a className="btn p" href="#impact">
                  Explore Our Ecosystem
                </a>
                <a className="btn s" href="/about">
                  About TRACE
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="stats" id="impact">
          <div className="wrap">
            <div className="head rv">
              <h2>TRACE Ecosystem in Numbers</h2>
              <div className="head-bar" aria-hidden="true" />
              <p>
                Building connections, empowering innovators and strengthening Sri Lanka’s technology
                ecosystem.
              </p>
            </div>
            <div className="grid">
              {STATS.map((stat, idx) => (
                <div className="card rv" key={stat.label} data-stat-idx={idx}>
                  <div className="stat-icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d={stat.icon} />
                    </svg>
                  </div>
                  <div className="stat-body">
                    <div className="num">
                      {stat.prefix && <span className="num-prefix">{stat.prefix}</span>}
                      <span>{counts[idx].toLocaleString('en-US')}</span>
                      {stat.suffix && <sup>{stat.suffix}</sup>}
                    </div>
                    <div className="label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pillars" id="pillars">
          <div className="wrap">
            <div className="pillars-head rv">
              <h2>{PILLARS_DATA.title}</h2>
              <p>{PILLARS_DATA.subtitle}</p>
            </div>
            <div className="pillars-grid">
              {PILLARS_DATA.items.map((pillar) => {
                const Icon = PILLAR_ICON_MAP[pillar.visualType] || Rocket;
                return (
                  <article key={pillar.id} className="pillar-card rv">
                    <div>
                      <div className="pillar-img-wrap">
                        <img src={pillar.image} alt={pillar.title} loading="lazy" />
                      </div>
                      <div className={`pillar-badge pillar-badge-${pillar.accent || 'sky'}`}>
                        <Icon size={16} />
                      </div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.description}</p>
                    </div>
                    {pillar.showLearnMore && (
                      <div className="pillar-footer">
                        <a href="/about#pillars" className="pillar-learn-more">
                          <span>Learn More</span>
                          <ArrowRight size={14} />
                        </a>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <div className="f">
            <div className="f-brand">
              <div className="f-brand-top">
                <a href="/home" className="f-logo-link">
                  <img src="/about-us/trace-logo.png" alt="TRACE Sri Lanka" className="f-logo-img" />
                </a>
                <span className="f-divider" aria-hidden="true" />
                <span className="f-kicker">TRACE SRI LANKA</span>
              </div>
              <p>
                TRACE Sri Lanka is the country’s largest innovation ecosystem, connecting
                entrepreneurs, startups, corporates and partners from TRACE Expert City.
              </p>
              <div className="f-socials">
                <a
                  href="https://www.facebook.com/tracesrilanka/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TRACE on Facebook"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://www.instagram.com/tracesrilanka/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TRACE on Instagram"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://www.linkedin.com/company/trace-sri-lanka/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TRACE on LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="https://tracesrilanka.lk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TRACE Website"
                >
                  <Globe size={16} />
                </a>
              </div>
            </div>

            <div>
              <h4>EXPLORE</h4>
              <ul>
                {FOOTER_EXPLORE.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>CONTACT</h4>
              <div className="f-contact-list">
                <div className="f-contact-item">
                  <MapPin size={16} className="f-icon" />
                  <div>
                    <strong>TRACE Expert City</strong>
                    <span>Maradana,</span>
                    <span>Colombo 10.</span>
                  </div>
                </div>
                <div className="f-contact-item">
                  <Phone size={16} className="f-icon" />
                  <a href="tel:+94706706791">+94 70 670 6791</a>
                </div>
                <div className="f-contact-item">
                  <Mail size={16} className="f-icon" />
                  <a href="mailto:connect@trace.lk">connect@trace.lk</a>
                </div>
              </div>
            </div>
          </div>

          <div className="copy">
            <span>
              © {new Date().getFullYear()} TRACE Sri Lanka (Technologically Re-Awakening Culture of
              Excellence). All Rights Reserved.
            </span>
            <div className="copy-links">
              <a href="/about">About Us</a>
              <span aria-hidden="true">•</span>
              <a href="/projects">Projects</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

