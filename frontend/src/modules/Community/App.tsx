import React from 'react';
import '../../common/tailwind-modules.css';
import { HeroSection } from './components/HeroSection';
import { CorporatePartners } from './sections/CorporatePartners';
import { Startups } from './sections/Startups';
import { LocalPartners } from './sections/LocalPartners';
import { InternationalPartners } from './sections/InternationalPartners';
import { GovernmentPartners } from './sections/GovernmentPartners';
import { UniversityPartners } from './sections/UniversityPartners';
import { SECTION_IDS, useActiveSection } from './hooks/useActiveSection';
import { Organization } from './types/organization';
import { fallbackOrganizations } from './data/fallbackData';
import { cachedFetchJson } from '../../common/apiCache';

const corporateLogos = new Map(
  fallbackOrganizations
    .filter(org => org.category === 'corporate' && org.logo.startsWith('/corporate/'))
    .map(org => [org.slug, org.logo] as const),
);

const CORPORATE_ORDER = [
  'CodeGen', 'Calcey', '99x', 'LSEG', 'VEGA', 'NCINGA', 'Nagarro',
  'Effective Solutions', 'HNB', 'SLT-Mobitel', 'Engenuity AI', 'SLTC', 'PMS', 'NIBM', 'OREL Corporation',
];

const STARTUP_ORDER = [
  'JENDO', 'Electrateq', 'Scouts', 'Optha Innovations', 'Generation Alpha', 'Feynman Global',
  'Ting Ting', 'Nester AI', 'Elexi', 'Makers Holdings', 'Third Place', 'Ufill', 'AI Grow',
  'ChargeNet', 'Iterative Labs', 'Good Life X', 'Centre for Smart Future', 'Colombo Urban Labs',
  'Ovita Organics', '3H Innovations',
];

const COMMUNITY_FEATURED: Organization[] = [
  { name: 'JENDO', slug: 'jendo', category: 'startup', logo: '/corporate/jendo.png', website: 'https://jendo.health/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Electrateq', slug: 'elektrateq', category: 'startup', logo: '/startup/eLECTRTEK.png', website: 'https://elektrateq.com/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Scouts', slug: 'scouts', category: 'startup', logo: '/startup/scouts-logo.webp', website: '', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Optha Innovations', slug: 'optha-innovations', category: 'startup', logo: '/partner-logos/ophtha-innovations.jpg', website: 'https://ophtha.health/#home', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Generation Alpha', slug: 'generation-alpha', category: 'startup', logo: '/startup-logos/generationalpha.jpeg', website: 'https://thegenerationalpha.com/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Feynman Global', slug: 'feynman-global', category: 'startup', logo: '/startup-logos/feynmanquantum.jpeg', website: 'https://feynman.global/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Ting Ting', slug: 'tingting', category: 'startup', logo: '/startup/ting-ting-logo.png', website: 'https://www.tingting.io/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Nester AI', slug: 'nester-ai', category: 'startup', logo: '/startup-logos/nestorai.jpeg', website: 'https://embuldeniya.github.io', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Elexi', slug: 'elexi', category: 'startup', logo: '/startup-logos/elexi.jpeg', website: '', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Makers Holdings', slug: 'makers-holdings', category: 'startup', logo: '/startup/makers-holdings.avif', website: 'https://thegenerationalpha.com/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Third Place', slug: 'third-place', category: 'startup', logo: '/startup/third-place.png', website: '', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Ufill', slug: 'ufill', category: 'startup', logo: '/startup/Ufill.jfif', website: 'https://ufill.net/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'AI Grow', slug: 'ai-grow', category: 'startup', logo: '/partner-logos/ai-grow-vega-innovations.jpg', website: 'https://aigrow.lk/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'ChargeNet', slug: 'chargenet', category: 'startup', logo: '/partner-logos/chargenet-vega-innovations.webp', website: 'https://chargenet.lk/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Iterative Labs', slug: 'iterative-labs', category: 'startup', logo: '/logos/iter8-white.webp', website: 'https://iterativelab.lk/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Good Life X', slug: 'good-life-x', category: 'startup', logo: '/corporate/goodlifex.png', website: 'https://www.goodlifex.com/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Centre for Smart Future', slug: 'centre-for-smart-future', category: 'startup', logo: '/partner-logos/centre-for-smart-future.jpg', website: '', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Colombo Urban Labs', slug: 'colombo-urban-labs', category: 'startup', logo: '/partner-logos/colombo-urban-labs.jpg', website: '', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'Ovita Organics', slug: 'ovita-organics', category: 'startup', logo: '/partner-logos/ovita-organics.jpg', website: 'https://owita.lk/', shortDescription: '', description: '', featured: true, isActive: true },
  { name: '3H Innovations', slug: '3h-innovations', category: 'startup', logo: '/startup-logos/3hinnovations.jpeg', website: 'https://researchandinnovations.lovable.app', shortDescription: '', description: '', featured: true, isActive: true },
];

const normalizeName = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const orderedFeatured = (items: Organization[], requested: string[], defaults: Organization[]) => {
  const byName = new Map(items.map((item) => [normalizeName(item.name), item]));
  const defaultByName = new Map(defaults.map((item) => [normalizeName(item.name), item]));
  return requested.map((name) => {
    const key = normalizeName(name);
    const matching = [...byName.entries()].find(([candidate]) => candidate.includes(key) || key.includes(candidate));
    return matching?.[1] ?? defaultByName.get(key);
  }).filter((item): item is Organization => Boolean(item));
};

const CORPORATE_DEFAULTS: Organization[] = [
  { name: 'PMS', slug: 'pms', category: 'corporate', logo: '/corporate/pms.png', website: '', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'SLTC', slug: 'sltc-corporate', category: 'corporate', logo: '/partner-logos/sltc-research-university.webp', website: '', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'NIBM', slug: 'nibm-corporate', category: 'corporate', logo: '/university-partners/NIBM.png', website: '', shortDescription: '', description: '', featured: true, isActive: true },
  { name: 'OREL Corporation', slug: 'orel-corporation', category: 'corporate', logo: '/partner-logos/orel-corporation.png', website: '', shortDescription: '', description: '', featured: true, isActive: true },
];

const COMMUNITY_LOGOS: Record<string, string> = {
  slasscom: '/local-partners/slasscom-new.png',
  tingting: '/startup/ting-ting-logo.png',
  thirdplace: '/startup/third-place.png',
  sltc: '/partner-logos/sltc-research-university.webp',
  sltccorporate: '/partner-logos/sltc-research-university.webp',
  sltcresearchuniversity: '/partner-logos/sltc-research-university.webp',
  orelcorporation: '/partner-logos/orel-corporation.png',
  orel: '/partner-logos/orel-corporation.png',
  opthainnovations: '/partner-logos/ophtha-innovations.jpg',
  ophthainnovations: '/partner-logos/ophtha-innovations.jpg',
  aigrow: '/partner-logos/ai-grow-vega-innovations.jpg',
  aigrowvegainnovations: '/partner-logos/ai-grow-vega-innovations.jpg',
  chargenet: '/partner-logos/chargenet-vega-innovations.webp',
  chargenetvegainnovations: '/partner-logos/chargenet-vega-innovations.webp',
  centreforsmartfuture: '/partner-logos/centre-for-smart-future.jpg',
  colombourbanlabs: '/partner-logos/colombo-urban-labs.jpg',
  ovitaorganics: '/partner-logos/ovita-organics.jpg',
  srilankaagripreneursforum: '/partner-logos/sri-lanka-agripreneurs-forum.png',
  srilankaagriprenuersforum: '/partner-logos/sri-lanka-agripreneurs-forum.png',
  neda: '/partner-logos/neda.jpg',
  universityofvavuniya: '/partner-logos/university-of-vavuniya.jpg',
  uov: '/partner-logos/university-of-vavuniya.jpg',
  universityofruhuna: '/partner-logos/university-of-ruhuna.png',
  uor: '/partner-logos/university-of-ruhuna.png',
  wayambauniversity: '/partner-logos/wayamba-university-of-sri-lanka.png',
  wusl: '/partner-logos/wayamba-university-of-sri-lanka.png',
  sabaragamuwauniversity: '/partner-logos/sabaragamuwa-university-of-sri-lanka.jpg',
  susl: '/partner-logos/sabaragamuwa-university-of-sri-lanka.jpg',
  universityofsrijayewardenepura: '/partner-logos/university-of-sri-jayawardenapura.png',
  universityofsrijayawardenepura: '/partner-logos/university-of-sri-jayawardenapura.png',
  usj: '/partner-logos/university-of-sri-jayawardenapura.png',
  lyceum: '/partner-logos/lyceum-campus.webp',
  lyceumcampus: '/partner-logos/lyceum-campus.webp',
  iterativelab: '/logos/iter8-white.webp',
  iterativelabs: '/logos/iter8-white.webp',
  projectroots: '/logos/project-roots.png',
};

function resolveCommunityLogo(org: Organization) {
  if (normalizeName(org.slug) === 'gudppl' || normalizeName(org.name) === 'gudppl') {
    return { ...org, logo: '/logos/gudppl-logo.png', website: 'http://localhost:4000/community' };
  }
  if (normalizeName(org.slug) === 'iiba' || normalizeName(org.name) === 'iiba') {
    return { ...org, logo: '/logos/iiba.svg', website: 'https://www.iiba.org/' };
  }
  if (normalizeName(org.slug).includes('generationalpha') || normalizeName(org.name).includes('generationalpha')) {
    return { ...org, logo: '/startup-logos/generationalpha.jpeg' };
  }
  const logo = COMMUNITY_LOGOS[normalizeName(org.slug)] ?? COMMUNITY_LOGOS[normalizeName(org.name)];
  if (logo) {
    const website = normalizeName(org.slug) === 'neda' || normalizeName(org.name) === 'neda'
      ? 'https://neda.gov.lk/'
      : normalizeName(org.slug) === 'projectroots' || normalizeName(org.name) === 'projectroots'
        ? 'https://projectrootsglobal.com/'
        : org.website;
    return { ...org, logo, website };
  }
  if (normalizeName(org.slug) === 'neda' || normalizeName(org.name) === 'neda') {
    return { ...org, website: 'https://neda.gov.lk/' };
  }

  // Older CMS entries still point to the original "coparate" directory.
  const corporateLogo = org.category === 'corporate' && corporateLogos.get(org.slug);
  if (corporateLogo && (!org.logo || /^\/?(?:community\/)?coparate\//.test(org.logo))) {
    return { ...org, logo: corporateLogo };
  }
  return org;
}

export const App: React.FC = () => {
  const [organizations, setOrganizations] = React.useState<Organization[]>(fallbackOrganizations);
  const { scrollToSection } = useActiveSection();

  // Restore the requested section after the directory replaces its initial data.
  React.useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (SECTION_IDS.includes(id)) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    }
  }, [organizations]);

  React.useEffect(() => {
    cachedFetchJson('/api/settings/content/community', { ttlMs: 120000 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
          setOrganizations(res.data.map(resolveCommunityLogo));
        }
      })
      .catch(() => {});
  }, []);

  // Dynamic reactive category counts calculated directly from organizations
  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = {
      corporate: 0,
      startup: 0,
      'local-partner': 0,
      'international-partner': 0,
      'government-partner': 0,
      'university-partner': 0,
    };
    organizations.forEach((org) => {
      counts[org.category] = (counts[org.category] || 0) + 1;
    });
    return counts;
  }, [organizations]);

  // Filter organizations by category
  const corporate = orderedFeatured(organizations.filter((o) => o.category === 'corporate'), CORPORATE_ORDER, CORPORATE_DEFAULTS);
  const startups = orderedFeatured(organizations.filter((o) => o.category === 'startup'), STARTUP_ORDER, COMMUNITY_FEATURED);
  const local = organizations.filter((o) => o.category === 'local-partner');
  const international = organizations.filter((o) => o.category === 'international-partner');
  const government = organizations.filter((o) => o.category === 'government-partner');
  const university = organizations.filter((o) => o.category === 'university-partner');

  // Direct navigation to official website when card is clicked
  const handleCardClick = (org: Organization) => {
    if (org.website && org.website.trim() !== '') {
      const url = org.website.startsWith('http://') || org.website.startsWith('https://')
        ? org.website
        : `https://${org.website}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-trace-surface text-trace-ink">
      {/* Hero Overview & Interactive Category Boxes */}
      <HeroSection
        totalCount={organizations.length}
        categoryCounts={categoryCounts}
        onNavigate={scrollToSection}
        onExploreClick={() => scrollToSection('corporate')}
      />

      {/* Main Directory Content */}
      <main className="flex-1">
        {/* Section 1: Corporate Partners */}
        <CorporatePartners
          organizations={corporate}
          onCardClick={handleCardClick}
        />

        {/* Section 2: Startups */}
        <Startups
          organizations={startups}
          onCardClick={handleCardClick}
        />

        {/* Section 3: Local Partners */}
        <LocalPartners
          organizations={local}
          onCardClick={handleCardClick}
        />

        {/* Section 4: International Partners */}
        <InternationalPartners
          organizations={international}
          onCardClick={handleCardClick}
        />

        {/* Section 5: Government Partners */}
        <GovernmentPartners
          organizations={government}
          onCardClick={handleCardClick}
        />

        {/* Section 6: University Partners */}
        <UniversityPartners
          organizations={university}
          onCardClick={handleCardClick}
        />
      </main>
    </div>
  );
};

export default App;
