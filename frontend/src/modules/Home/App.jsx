import React, { useEffect, useRef, useState } from 'react';
import { Facebook, Globe, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import './index.css';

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
    n: 15,
    suffix: '',
    label: 'Locations Across Sri Lanka',
    icon: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  },
  {
    n: 500,
    suffix: '+',
    label: 'Research Plus',
    icon: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M8 15h8',
  },
  {
    n: 28,
    suffix: '',
    label: 'Connected Universities',
    icon: 'M22 10l-10-5-10 5 10 5 10-5zM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5',
  },
];

const PARTNERS = [
  { name: 'Calcey', logo: '/community/coparate/Calcey.jfif' },
  { name: 'Ceylbee', logo: '/community/coparate/ceylbee.png' },
  { name: 'CodeGen', logo: '/community/coparate/CodeGen.avif' },
  { name: 'Effective Solutions', logo: '/community/coparate/effective-solutions.png' },
  { name: 'TRACE', logo: '/about-us/trace-logo.png' },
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
      { threshold: 0.2 }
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
            <div>
              <div className="eyebrow rv">TRACE Sri Lanka</div>
              <h1 className="rv">
                Sri Lanka’s Largest <em>Innovation</em> Ecosystem
              </h1>
              <p className="lead rv">
                Empowering entrepreneurs, accelerating startups and connecting industries to shape
                Sri Lanka’s innovation-driven future.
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

            <div className="frame rv">
              <div className="photo">
                <img src="/about-us/hero.jpeg" alt="TRACE Sri Lanka community" />
              </div>
              <div className="badge">
                <b>
                  {STATS[1].n}
                  {STATS[1].suffix}
                </b>
                <span>Startups in the ecosystem</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats" id="impact">
          <div className="wrap">
            <div className="head rv">
              <h2>Our Impact in Numbers</h2>
              <p>
                Building connections, empowering innovators and strengthening Sri Lanka’s technology
                ecosystem.
              </p>
            </div>
            <div className="grid">
              {STATS.map((stat, idx) => (
                <div className="card rv" key={stat.label} data-stat-idx={idx}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={stat.icon} />
                  </svg>
                  <div className="num">
                    <span>{counts[idx].toLocaleString('en-US')}</span>
                    {stat.suffix && <sup>{stat.suffix}</sup>}
                  </div>
                  <div className="label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="partners">
          <div className="wrap">
            <div className="pwrap">
              <span>Trusted by &amp; working with</span>
              <div className="plist">
                {PARTNERS.map((partner) => (
                  <img key={partner.name} src={partner.logo} alt={partner.name} loading="lazy" />
                ))}
              </div>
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

