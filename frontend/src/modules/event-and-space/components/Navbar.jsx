import React, { useState, useEffect } from 'react';

export default function Navbar({
  activeTab,
  setActiveTab,
  scrollToHero,
  scrollToEvents,
  focusSearch,
  currentUser,
  logout,
  openLoginModal,
  openSignupModal,
  openAdminModal,
  openMyRegistrationsModal,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [eventsDropdownOpen, setEventsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMobileMenuOpen(false);

  // Transparent only on Home page when not scrolled down AND mobile menu is closed
  const isTransparent = activeTab === 'home' && !isScrolled && !mobileMenuOpen;

  return (
    <header className={`navbar ${isTransparent ? 'navbar-transparent' : 'navbar-solid'} ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="nav-container">
        <a
          href="/home"
          className="brand"
          onClick={closeMobile}
          aria-label="TRACE Sri Lanka Home"
          title="Go to TRACE Sri Lanka Home"
          style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', textDecoration: 'none' }}
        >
          <img src="/about-us/trace-logo.png" alt="TRACE Sri Lanka" className="trace-logo-img" loading="eager" decoding="async" />
        </a>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="mobile-hamburger-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>

        {/* Desktop Navigation Links */}
        <nav className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="/home" className="nav-link" onClick={closeMobile}>
            Home
          </a>
          <a href="/about" className="nav-link" onClick={closeMobile}>
            About
          </a>
          <a href="/projects" className="nav-link" onClick={closeMobile}>
            Projects
          </a>
          <a href="/innovation-academy" className="nav-link" onClick={closeMobile}>
            Innovation Academy
          </a>
          <div
            className="nav-dropdown"
            onMouseEnter={() => setEventsDropdownOpen(true)}
            onMouseLeave={() => setEventsDropdownOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${['home', 'upcoming', 'past', 'my-events', 'calendar'].includes(activeTab) ? 'active' : ''}`}
              onClick={() => { scrollToHero(); setEventsDropdownOpen(false); closeMobile(); }}
            >
              <span>Events</span>
              <i className={`fa-solid fa-chevron-down nav-dropdown-caret ${eventsDropdownOpen ? 'open' : ''}`} />
            </button>
            {eventsDropdownOpen && (
              <div className="nav-dropdown-menu">
                <button
                  type="button"
                  className={`nav-dropdown-item ${activeTab === 'home' ? 'active' : ''}`}
                  onClick={() => { scrollToHero(); setEventsDropdownOpen(false); closeMobile(); }}
                >
                  All Events
                </button>
                <button
                  type="button"
                  className={`nav-dropdown-item ${activeTab === 'upcoming' ? 'active' : ''}`}
                  onClick={() => { scrollToEvents('upcoming'); setEventsDropdownOpen(false); closeMobile(); }}
                >
                  Upcoming Events
                </button>
                <button
                  type="button"
                  className={`nav-dropdown-item ${activeTab === 'past' ? 'active' : ''}`}
                  onClick={() => { scrollToEvents('past'); setEventsDropdownOpen(false); closeMobile(); }}
                >
                  Past Events
                </button>
                {currentUser && !(currentUser?.isAdmin || currentUser?.role === 'admin' || currentUser?.role === 'super_admin' || currentUser?.role === 'branch_admin' || currentUser?.email === 'admin@trace.lk') && (
                  <>
                    <button
                      type="button"
                      className={`nav-dropdown-item ${activeTab === 'my-events' ? 'active' : ''}`}
                      onClick={() => { openMyRegistrationsModal(); setEventsDropdownOpen(false); closeMobile(); }}
                    >
                      My Events
                    </button>
                    <button
                      type="button"
                      className={`nav-dropdown-item ${activeTab === 'calendar' ? 'active' : ''}`}
                      onClick={() => {
                        setActiveTab('calendar');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setEventsDropdownOpen(false);
                        closeMobile();
                      }}
                    >
                      Calendar
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
          <button
            className={`nav-link ${activeTab === 'venues-page' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('venues-page');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              closeMobile();
            }}
          >
            Spaces
          </button>
          <a href="/community" className="nav-link" onClick={closeMobile}>
            Community
          </a>
          <a href="/blog" className="nav-link" onClick={closeMobile}>
            Blog
          </a>
          <a href="#contact" className="nav-link" onClick={closeMobile}>
            Contact
          </a>

          {!currentUser ? (
            <div className="nav-auth-group">
              <button className="btn btn-sm btn-outline" onClick={() => { openLoginModal(); closeMobile(); }}>Log In</button>
              <button className="btn btn-sm btn-primary" onClick={() => { openSignupModal(); closeMobile(); }}>Sign Up</button>
            </div>
          ) : (
            <div className="nav-auth-group">
              <div
                className="user-profile-badge"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setActiveTab('profile');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  closeMobile();
                }}
              >
                <img
                  src={
                    (currentUser.avatar && currentUser.avatar.trim() !== '')
                      ? currentUser.avatar
                      : `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name || 'User')}&background=5d4df6&color=fff&size=100`
                  }
                  alt={currentUser.name}
                  style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover' }}
                  loading="lazy" decoding="async" width={26} height={26}
                />
                <span>{currentUser.name}</span>
              </div>
              <button className="btn btn-sm btn-outline" onClick={() => { logout(); closeMobile(); }}>Logout</button>
            </div>
          )}

          {(currentUser?.isAdmin || currentUser?.role === 'admin' || currentUser?.role === 'super_admin' || currentUser?.role === 'branch_admin' || currentUser?.email === 'admin@trace.lk') && (
            <button className="btn btn-sm btn-admin" onClick={() => { openAdminModal(); closeMobile(); }} title="Admin Panel">
              <i className="fa-solid fa-sliders"></i> Admin
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
