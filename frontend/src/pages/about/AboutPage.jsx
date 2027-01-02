import React, { useEffect, useState } from 'react';
import '../../styles/tailwind-modules.css';
import HeroSection from '../../features/about/components/HeroSection';
import StorySection from '../../features/about/components/StorySection';
import PillarsSection from '../../features/about/components/PillarsSection';
import GovernanceSection from '../../features/about/components/GovernanceSection';
import { MemberModal } from '../../features/about/components/Modals';

export default function App() {
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'smooth';
    if (window.location.hash === '#pillars') {
      document.getElementById('pillars')?.scrollIntoView({ behavior: 'instant' });
    }
    return () => {
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-trace-ink">
      <main className="flex-1">
        <HeroSection />
        <StorySection />
        <PillarsSection />
        <GovernanceSection onSelectMember={setSelectedMember} />
      </main>

      <MemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </div>
  );
}

