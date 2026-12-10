import React from 'react';
import { TraceNavbar } from '../../Home/App';

export default function Navbar({
  activeTab,
  setActiveTab,
  scrollToHero,
  scrollToEvents,
  currentUser,
  logout,
  openLoginModal,
  openSignupModal,
  openAdminModal,
  openMyRegistrationsModal,
}) {
  const isAdmin =
    currentUser?.isAdmin ||
    ['admin', 'super_admin', 'branch_admin'].includes(currentUser?.role) ||
    currentUser?.email === 'admin@trace.lk';

  const goToTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (event, key) => {
    if (key !== 'events' && key !== 'spaces') return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (key === 'events') {
      scrollToHero();
    } else {
      goToTab('venues-page');
    }
  };

  const actions = [
    { label: 'All Events', onClick: scrollToHero },
    { label: 'Upcoming Events', onClick: () => scrollToEvents('upcoming') },
    { label: 'Past Events', onClick: () => scrollToEvents('past') },
  ];

  if (currentUser) {
    if (isAdmin) {
      actions.push({ label: 'Admin', onClick: openAdminModal });
    } else {
      actions.push(
        { label: 'My Events', onClick: openMyRegistrationsModal },
        { label: 'Calendar', onClick: () => goToTab('calendar') },
      );
    }
    actions.push(
      { label: 'Profile', onClick: () => goToTab('profile') },
      { label: 'Log Out', onClick: logout },
    );
  }

  const headerActions = currentUser ? [] : [
    { label: 'Log In', onClick: openLoginModal },
    { label: 'Sign Up', onClick: openSignupModal, primary: true },
  ];

  return (
    <TraceNavbar
      activeKey={activeTab === 'venues-page' ? 'spaces' : 'events'}
      fixed
      overlayHero={activeTab === 'home'}
      showContact={false}
      actions={actions}
      headerActions={headerActions}
      onNavigate={handleNavigate}
    />
  );
}
