import { SITE_ORIGIN, MODULE_LAYOUT_CONFIG, publicPages, isPrivatePath } from '../seo/metadata';
import { updateHeadMeta } from '../seo/updateHeadMeta';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ADMIN_HUB_HREF, PRIVACY_HREF, SPA_NAVIGATE_EVENT, TERMS_HREF, getLegacyAdminHref } from './navigation';
import SiteLayout from '../layouts/SiteLayout';
import { PILLARS_DATA } from '../data/pillarsData';

const EventsSpacesApp = lazy(() => import('./EventsSpacesRoutes'));
const CommunityApp = lazy(() => import('../pages/community/CommunityPage.tsx'));
const StartupDirectory = lazy(() => import('../pages/community/StartupDirectory.jsx'));
const AcademyApp = lazy(() => import('./InnovationAcademyRoutes.jsx'));
const ProjectsApp = lazy(() => import('./ProjectsRoutes.jsx'));
const PillarPage = lazy(() => import('../pages/projects/PillarPage.jsx'));
const AboutUsApp = lazy(() => import('../pages/about/AboutPage.jsx'));
const BlogPageApp = lazy(() => import('../pages/blog/BlogPage.jsx'));
const HomeApp = lazy(() => import('../pages/home/HomePage.jsx'));
const ContactPage = lazy(() => import('../pages/contact/ContactPage.jsx'));
const LegalPage = lazy(() => import('../pages/legal/LegalPage.jsx'));
const AdminHub = lazy(() => import('../pages/admin/AdminHub.jsx'));

const adminPath = ADMIN_HUB_HREF.toLowerCase();

const getActiveModule = (pathname) => {
  const clean = (pathname || '/').toLowerCase();
  if (clean === adminPath || clean.startsWith(`${adminPath}/`) || getLegacyAdminHref(clean)) {
    return 'admin';
  }
  if (clean === '/' || clean === '/home' || clean.startsWith('/home/')) {
    return 'home';
  }
  if (clean === '/contact' || clean === '/contact/') {
    return 'contact';
  }
  if (clean === TERMS_HREF || clean === `${TERMS_HREF}/`) {
    return 'terms';
  }
  if (clean === PRIVACY_HREF || clean === `${PRIVACY_HREF}/`) {
    return 'privacy';
  }
  if (/^\/community\/startups\/?$/.test(clean)) {
    return 'startup-directory';
  }
  if (clean === '/community' || clean.startsWith('/community/')) {
    return 'community';
  }
  if (
    clean === '/innovation-academy' ||
    clean.startsWith('/innovation-academy/') ||
    clean === '/projects/innovation-academy' ||
    clean.startsWith('/projects/innovation-academy/')
  ) {
    return 'academy';
  }
  if (clean === '/projects' || clean.startsWith('/projects/') || /^\/our-rnd-fund\/?$/.test(clean)) {
    return 'projects';
  }
  if (
    clean === '/accelerator-incubator' ||
    clean.startsWith('/accelerator-incubator/') ||
    clean === '/accelerators-incubators' ||
    clean.startsWith('/accelerators-incubators/')
  ) {
    return 'accelerator';
  }
  if (
    clean === '/grant-investment' ||
    clean.startsWith('/grant-investment/') ||
    clean === '/grants-investments' ||
    clean.startsWith('/grants-investments/')
  ) {
    return 'grant-investment';
  }
  if (clean === '/about' || clean.startsWith('/about/') || clean === '/about-us' || clean.startsWith('/about-us/')) {
    return 'about';
  }
  if (clean === '/blog' || clean.startsWith('/blog/')) {
    return 'blog';
  }
  return 'events-spaces';
};

const ModuleLoader = () => (
  <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--trace-royal)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
    Loading TRACE platform...
  </div>
);

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname || '/');
  const path = pathname.toLowerCase().replace(/\/$/, '');
  const pillar = path.startsWith('/pillars/') && PILLARS_DATA.items.find((item) => item.href === path);
  const activeModule = pillar ? 'pillar' : getActiveModule(pathname);

  useEffect(() => {
    const syncLocation = () => setPathname(window.location.pathname || '/');
    window.addEventListener('popstate', syncLocation);
    window.addEventListener(SPA_NAVIGATE_EVENT, syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener(SPA_NAVIGATE_EVENT, syncLocation);
    };
  }, []);

  // Keep page title, meta description, Open Graph, robots, and canonical URL accurate per route
  useEffect(() => {
    if (activeModule === 'admin') {
      updateHeadMeta({
        title: 'Admin Portal | TRACE Sri Lanka',
        description: 'TRACE Sri Lanka administrative portal.',
        canonicalUrl: `${SITE_ORIGIN}${ADMIN_HUB_HREF}`,
        robots: 'noindex, nofollow',
      });
      return;
    }
    const config = MODULE_LAYOUT_CONFIG[activeModule] || MODULE_LAYOUT_CONFIG['events-spaces'];
    const clean = (pathname || '/').toLowerCase();
    const page = publicPages.get(path || '/');
    if (page) {
      updateHeadMeta({ ...page, canonicalUrl: SITE_ORIGIN + page.canonicalPath });
      return;
    }
    const robots = isPrivatePath(path) ? 'noindex, nofollow' : 'index, follow';
    if (activeModule === 'events-spaces') {
      const isSpaces =
        clean.startsWith('/spaces') ||
        clean.startsWith('/venues') ||
        clean.startsWith('/events/spaces') ||
        clean.startsWith('/events/venues');
      updateHeadMeta({
        robots,
        title: isSpaces ? 'Spaces | TRACE Sri Lanka' : 'Events | TRACE Sri Lanka',
        description: isSpaces
          ? 'Book auditoriums, innovation labs, co-working bays, and event spaces across TRACE Expert City and regional TRACE hubs in Sri Lanka.'
          : config.description,
        canonicalUrl: `${SITE_ORIGIN}${isSpaces ? '/spaces' : clean === '/' ? '/events' : pathname}`,
      });
    } else {
      const normalizedPath =
        clean === '/home' || clean === '/home/'
          ? '/'
          : clean === '/about-us' || clean === '/about-us/'
            ? '/about'
            : pathname === '/'
              ? '/'
              : pathname.replace(/\/+$/, '') || config.canonicalPath;
      updateHeadMeta({
        robots,
        title: pillar ? `${pillar.title} | TRACE Sri Lanka` : config.title,
        description: pillar ? pillar.description : config.description || MODULE_LAYOUT_CONFIG.home.description,
        canonicalUrl: `${SITE_ORIGIN}${normalizedPath}`,
      });
    }
  }, [activeModule, path, pathname, pillar]);

  if (activeModule === 'admin') {
    return (
      <Suspense fallback={<ModuleLoader />}>
        <AdminHub />
      </Suspense>
    );
  }

  const layoutConfig = MODULE_LAYOUT_CONFIG[activeModule] || MODULE_LAYOUT_CONFIG['events-spaces'];
  const cleanPath = (pathname || '').toLowerCase();
  const isSpacesPath =
    cleanPath.startsWith('/spaces') ||
    cleanPath.startsWith('/venues') ||
    cleanPath.startsWith('/events/spaces') ||
    cleanPath.startsWith('/events/venues');
  const defaultNav =
    activeModule === 'events-spaces'
      ? { ...layoutConfig.defaultNav, activeKey: isSpacesPath ? 'spaces' : 'events' }
      : layoutConfig.defaultNav;

  let moduleElement;
  if (activeModule === 'community') {
    moduleElement = <CommunityApp />;
  } else if (activeModule === 'startup-directory') {
    moduleElement = <StartupDirectory />;
  } else if (activeModule === 'academy') {
    moduleElement = <AcademyApp />;
  } else if (activeModule === 'projects') {
    moduleElement = <ProjectsApp />;
  } else if (pillar) {
    moduleElement = <PillarPage pillarId={pillar.id} title={pillar.title} description={pillar.description} />;
  } else if (activeModule === 'accelerator') {
    moduleElement = <ProjectsApp mode="accelerator" />;
  } else if (activeModule === 'grant-investment') {
    moduleElement = <ProjectsApp mode="grant-investment" />;
  } else if (activeModule === 'about') {
    moduleElement = <AboutUsApp />;
  } else if (activeModule === 'blog') {
    moduleElement = <BlogPageApp />;
  } else if (activeModule === 'home') {
    moduleElement = <HomeApp />;
  } else if (activeModule === 'contact') {
    moduleElement = <ContactPage />;
  } else if (activeModule === 'terms' || activeModule === 'privacy') {
    moduleElement = <LegalPage documentType={activeModule} />;
  } else {
    moduleElement = <EventsSpacesApp />;
  }

  return (
    <SiteLayout
      moduleKey={activeModule}
      defaultNav={defaultNav}
      wrapperClassName={layoutConfig.wrapperClassName}
    >
      <Suspense fallback={<ModuleLoader />}>
        {moduleElement}
      </Suspense>
    </SiteLayout>
  );
}
