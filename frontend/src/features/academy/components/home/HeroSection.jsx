import React from 'react';
import { GraduationCap, Presentation, UsersRound, LogIn, UserPlus } from 'lucide-react';
import HeroSectionTabs from '../../../../components/HeroSectionTabs';
import { useAuth } from '../../context/AuthContext';

const ACADEMY_SECTIONS = [
  { id: 'programs', label: 'Programs', icon: GraduationCap },
  { id: 'workshops', label: 'Workshops', icon: Presentation },
  { id: 'facilitators', to: '/facilitators', label: 'Facilitators', icon: UsersRound },
];

export default function HeroSection() {
  const { isAuthenticated, openLoginModal, openRegisterModal } = useAuth();

  return (
    <section className="academy-hero" aria-labelledby="academy-hero-title">
      <img
        src="/innovation-academy/hero-academy.webp"
        alt="TRACE Innovation Academy participants at workshops and certificate presentations"
        className="academy-hero__photo"
        fetchPriority="high"
        decoding="async"
      />
      <div className="trace-photo-shade" aria-hidden="true" />

      <div className="academy-hero__inner">
        <div className="academy-hero__copy">
          <h1 id="academy-hero-title">
            Inspiring innovation <span>across Sri Lanka</span>
          </h1>

          <p className="academy-hero__description">
            Empowering Creative Minds to Transform Innovative Ideas into Sustainable Business Models
            through hands-on prototyping, human-centered design, and high-growth incubation.
          </p>

          {!isAuthenticated && (
            <div className="academy-hero__actions" aria-label="Account access">
              <button type="button" className="academy-button academy-button--outline" onClick={openLoginModal}>
                <LogIn size={17} aria-hidden="true" />
                Login
              </button>
              <button type="button" className="academy-button academy-button--solid" onClick={openRegisterModal}>
                <UserPlus size={17} aria-hidden="true" />
                Sign up
              </button>
            </div>
          )}

          <HeroSectionTabs label="Academy sections" sections={ACADEMY_SECTIONS} />
        </div>
      </div>
    </section>
  );
}
