export const BLOG_NAV_LINKS = [
  { label: 'Home', href: 'https://tracesrilanka.lk/home', active: false },
  { label: 'About', href: '/about', active: false },
  { label: 'Projects', href: '/projects', active: false },
  { label: 'Innovation Academy', href: '/innovation-academy', active: false },
  { label: 'Events', href: '/events', active: false },
  { label: 'Spaces', href: '/spaces', active: false },
  { label: 'Community', href: '/community', active: false },
  { label: 'Blog', href: '#top', active: true },
];

export const BLOG_CATEGORIES = ['All', 'Delegation Visit', 'Visit', 'Events', 'Session', 'Technology'];

const LEGACY_CATEGORIES = new Set(['News', 'Community', 'Innovation']);
const LEGACY_TECHNOLOGY_VISITS = new Set([
  'c-camp-delegation-visits-trace-sri-lanka',
  'agriculture-students-explore-food-technology-bread-centre',
]);

export const DEFAULT_BLOG_FALLBACK_IMAGE = '/about-us/hero.jpeg';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatBlogDate(dateStr) {
  if (!dateStr) return '';
  const match = String(dateStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const year = match[1];
    const monthIdx = parseInt(match[2], 10) - 1;
    const day = parseInt(match[3], 10);
    if (monthIdx >= 0 && monthIdx < 12) {
      return `${MONTH_NAMES[monthIdx]} ${day}, ${year}`;
    }
  }
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    return `${MONTH_NAMES[parsed.getMonth()]} ${parsed.getDate()}, ${parsed.getFullYear()}`;
  }
  return String(dateStr);
}

export function formatBlogTime(timeStr) {
  if (!timeStr) return '';
  const clean = String(timeStr).trim();
  const match = clean.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return clean;
  let hours = parseInt(match[1], 10);
  const mins = match[2];
  const suffix = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}:${mins} ${suffix}`;
}

export const FALLBACK_BLOGS = [
  {
    _id: 'blog-1',
    title: 'TRACE Sri Lanka Showcases Its Innovation Ecosystem to Regional Delegation Selected by the Asian Development Bank',
    slug: 'trace-sri-lanka-showcases-innovation-ecosystem-adb-delegation',
    category: 'Delegation Visit',
    featured: true,
    publishedDate: '2026-11-11',
    publishedTime: '10:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      "TRACE Sri Lanka welcomed a distinguished regional delegation selected by the Asian Development Bank to TRACE Expert City, highlighting Sri Lanka's growing startup ecosystem, collaborative workspaces, and national technology initiatives.",
    images: ['https://tracesrilanka.lk/api/media/file/FDL03722.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-2',
    title: 'Ocean Hackathon® 2026: Bringing Ocean Innovation to Sri Lanka',
    slug: 'ocean-hackathon-2026-bringing-ocean-innovation-to-sri-lanka',
    category: 'Events',
    featured: false,
    publishedDate: '2026-11-10',
    publishedTime: '09:30',
    location: 'Galle, Sri Lanka',
    description:
      'Southern Innovation Hub, with the support of TRACE and FORUM by BrandFactory, hosted Ocean Hackathon® 2026 in Galle, Sri Lanka’s first participation in this international innovation competition.',
    images: ['https://tracesrilanka.lk/api/media/file/863613801_39279118561732934_3095457355813052010_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-3',
    title: 'Learning Beyond the Classroom: Universal College Lanka Visits TRACE Expert City',
    slug: 'learning-beyond-the-classroom-ucl-visits-trace-expert-city',
    category: 'Visit',
    featured: false,
    publishedDate: '2026-10-27',
    publishedTime: '11:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE welcomed students and representatives from Universal College Lanka (UCL) to TRACE Expert City for an industry visit focused on innovation, technology, and entrepreneurship.',
    images: ['https://tracesrilanka.lk/api/media/file/822900795_1701830088561927_5260231870623034057_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-4',
    title: 'NIBM Campus Students Visit TRACE Expert City to Explore Innovation and Entrepreneurship',
    slug: 'nibm-campus-students-visit-trace-expert-city',
    category: 'Visit',
    featured: false,
    publishedDate: '2026-10-23',
    publishedTime: '10:30',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE welcomed students from NIBM Campus to TRACE Expert City for an industry visit focused on technology, innovation, and entrepreneurship.',
    images: ['https://tracesrilanka.lk/api/media/file/830027999_1709745107770425_4415926655763038477_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-5',
    title: 'SHED 11.0: Bringing Together Climate and EarthTech Communities at TRACE Expert City',
    slug: 'shed-11-climate-and-earthtech-communities-trace',
    category: 'Events',
    featured: false,
    publishedDate: '2026-10-21',
    publishedTime: '14:15',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE hosted SHED 11.0 – Climate & EarthTech Community Meetup at TRACE Expert City, Colombo 10.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-10-21%20at%2014.19.08.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-6',
    title: 'TRACE Sri Lanka Welcomes the World Bank Group',
    slug: 'trace-sri-lanka-welcomes-the-world-bank-group',
    category: 'Delegation Visit',
    featured: false,
    publishedDate: '2026-10-20',
    publishedTime: '11:30',
    location: 'TRACE Expert City, Colombo 10',
    description:
      "TRACE hosted a high-level delegation from the World Bank Group at TRACE Expert City, strengthening the island's technology, startup, and innovation landscape.",
    images: ['https://tracesrilanka.lk/api/media/file/9107334d-87bc-4dee-9eee-ac3b095dbeb8.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-7',
    title: 'EFASL Youth Leadership Programme 2026: Connecting Generations, Empowering Future Leaders',
    slug: 'efasl-youth-leadership-programme-2026',
    category: 'Community',
    featured: false,
    publishedDate: '2026-10-19',
    publishedTime: '15:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE engaged with the Eisenhower Fellowships Association of Sri Lanka (EFASL) Youth Leadership Programme 2026.',
    images: ['https://tracesrilanka.lk/api/media/file/825614911_1705052064906396_7421537907575847669_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-8',
    title: 'TRACE Sri Lanka Welcomes German Parliamentary Delegation to Strengthen International Collaboration',
    slug: 'trace-welcomes-german-parliamentary-delegation',
    category: 'Delegation Visit',
    featured: false,
    publishedDate: '2026-10-12',
    publishedTime: '14:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Sri Lanka welcomed a German Parliamentary Delegation to TRACE Expert City to discuss cross-border technology partnerships, startup exchanges, and international ecosystem collaboration.',
    images: ['https://tracesrilanka.lk/api/media/file/GV_1-1.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-9',
    title: 'World Bank Group Vice President and CIO Visits TRACE Expert City to Explore Sri Lanka’s Innovation Ecosystem',
    slug: 'world-bank-vp-and-cio-visits-trace-expert-city',
    category: 'Delegation Visit',
    featured: false,
    publishedDate: '2026-10-12',
    publishedTime: '10:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      "The World Bank Group Vice President and Chief Information Officer visited TRACE Expert City to explore Sri Lanka's digital transformation initiatives and vibrant innovation ecosystem.",
    images: ['https://tracesrilanka.lk/api/media/file/WB_1.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-10',
    title: 'How to Build an Investable Startups: Insights from Sivarajah Ramanathan',
    slug: 'how-to-build-an-investable-startup-sivarajah-ramanathan',
    category: 'Session',
    featured: false,
    publishedDate: '2026-10-08',
    publishedTime: '13:50',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'Sivarajah Ramanathan, former CEO of TANSIM, shared insights on building investable startups and thriving startup ecosystems at TRACE Expert City.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-10-08%20at%2013.50.09.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-11',
    title: 'Strengthening Cross-Border Innovation: C-CAMP Delegation Visits TRACE Sri Lanka',
    slug: 'c-camp-delegation-visits-trace-sri-lanka',
    category: 'Delegation Visit',
    featured: false,
    publishedDate: '2026-09-28',
    publishedTime: '13:45',
    location: 'TRACE Expert City, Colombo 10',
    description:
      "TRACE hosted a delegation from India's Centre for Cellular and Molecular Platforms (C-CAMP), headed by its CEO and Director, Dr. Taslimarif Saiyed.",
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-09-28%20at%2013.46.57.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-12',
    title: 'Mohamed Aflal: Turning Local Challenges into Community Impact',
    slug: 'mohamed-aflal-turning-local-challenges-into-community-impact',
    category: 'Community',
    featured: false,
    publishedDate: '2026-09-15',
    publishedTime: '09:50',
    location: 'Kantale, Sri Lanka',
    description:
      'Mohamed Aflal, a 24-year-old changemaker from Kantale, Sri Lanka, has transformed personal ambition into regional impact.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-09-15%20at%2009.50.41.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-13',
    title: 'Midweek Boost Brings Music, Games & Community to The Third Place',
    slug: 'midweek-boost-brings-music-games-community-third-place',
    category: 'Events',
    featured: false,
    publishedDate: '2026-09-08',
    publishedTime: '17:30',
    location: 'The Third Place, TRACE Expert City',
    description:
      'The Third Place at TRACE Expert City hosted Midweek Boost on Tuesday, 25 August.',
    images: ['https://tracesrilanka.lk/api/media/file/787409606_1674048741340062_6673734950913762457_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-14',
    title: 'TRACE Angel Meetup: Connecting Investors with Sri Lanka’s Startup Ecosystem',
    slug: 'trace-angel-meetup-connecting-investors-with-startups',
    category: 'Events',
    featured: false,
    publishedDate: '2026-09-02',
    publishedTime: '18:00',
    location: 'Third Place Cafe, TRACE Expert City',
    description:
      'TRACE Expert City gathered investors, startup founders, and ecosystem builders at Third Place Cafe for an exclusive Angel Meetup on August 18, 2026.',
    images: ['https://tracesrilanka.lk/api/media/file/20260818_180058.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-15',
    title: 'Beyond First Effects: Rethinking Policy with Rohan Pethiyagoda',
    slug: 'beyond-first-effects-rethinking-policy-rohan-pethiyagoda',
    category: 'Session',
    featured: false,
    publishedDate: '2026-08-24',
    publishedTime: '12:40',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'Dr. Rohan Pethiyagoda explores second-order effects, evidence-based policy, and human behavior in decision-making at TRACE Expert City.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-08-21%20at%2012.42.35%20%281%29.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-16',
    title: 'Faculty of Agriculture and Plantation Management Students Explore Food Technology at BREAD Centre',
    slug: 'agriculture-students-explore-food-technology-bread-centre',
    category: 'Visit',
    featured: false,
    publishedDate: '2026-08-21',
    publishedTime: '16:40',
    location: 'BREAD Centre, Makandura',
    description:
      'Students and academic staff visited the BREAD Centre in Makandura.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-08-03%20at%204.44.11%20PM-1.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-17',
    title: 'Finding Your Way Back: How Project Roots Is Reconnecting Sri Lankans Around the World with Home',
    slug: 'finding-your-way-back-project-roots-sri-lanka',
    category: 'Community',
    featured: false,
    publishedDate: '2026-08-20',
    publishedTime: '11:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'Project Roots connects the global Sri Lankan diaspora with local opportunities, innovation initiatives, and community impact across the island.',
    images: ['https://tracesrilanka.lk/api/media/file/DSC_5775%20%281%29.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-18',
    title: 'Royal College Students Visit TRACE Expert City',
    slug: 'royal-college-students-visit-trace-expert-city',
    category: 'Visit',
    featured: false,
    publishedDate: '2026-08-18',
    publishedTime: '10:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE welcomed 45 Royal College students for an immersive industry visit on July 31, 2026.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-07-31%20at%209.41.42%20PM.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-19',
    title: 'Shivarajah Ramanathan Appointed to TRACE Governing Council to Drive Sri Lanka’s Tech and Innovation Future',
    slug: 'shivarajah-ramanathan-appointed-trace-governing-council',
    category: 'News',
    featured: false,
    publishedDate: '2026-08-11',
    publishedTime: '10:10',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'Sivarajah Ramanathan has been appointed as a Governing Council Member of TRACE.',
    images: ['https://tracesrilanka.lk/api/media/file/ChatGPT%20Image%20Aug%2011%2C%202026%2C%2010_09_39%20AM.png'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-20',
    title: 'Prof. Thrishantha Nanayakkara Leads Design Ideation Talk at TRACE',
    slug: 'prof-thrishantha-nanayakkara-design-ideation-talk-trace',
    category: 'Session',
    featured: false,
    publishedDate: '2026-08-07',
    publishedTime: '10:15',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Expert City hosted a guest talk featuring Prof. Thrishantha Nanayakkara of Imperial College London on July 27, 2026.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-07-27%20at%2010.13.29%20AM.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-21',
    title: 'Driving Sri Lanka’s Circular Transition: Nalanda Innovation Hub Leads Action in Ratnapura and Balangoda',
    slug: 'driving-sri-lankas-circular-transition-nalanda-innovation-hub',
    category: 'Innovation',
    featured: false,
    publishedDate: '2026-08-04',
    publishedTime: '15:40',
    location: 'Ratnapura & Balangoda',
    description:
      'Nalanda Innovation Hub promotes circular economy solutions through waste segregation, composting, eco-entrepreneurship, and community engagement. Article by Kithnuli Amarasinghe.',
    images: ['https://tracesrilanka.lk/api/media/file/ChatGPT%20Image%20Aug%203%2C%202026%2C%2003_41_26%20PM.png'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-22',
    title: 'Where Fashion Meets Creativity: Face of Sri Lanka 2026 Takes Centre Stage at TRACE Expert City',
    slug: 'face-of-sri-lanka-2026-takes-centre-stage-trace',
    category: 'Events',
    featured: false,
    publishedDate: '2026-08-04',
    publishedTime: '18:30',
    location: 'BAY 07, TRACE Expert City, Maradana',
    description:
      'Face of Sri Lanka 2026 is set to host its Grand Finale at BAY 07, TRACE Expert City, Maradana.',
    images: ['https://tracesrilanka.lk/api/media/file/DSC04888.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-23',
    title: 'Uva Wellassa University Students Visit TRACE Expert City',
    slug: 'uva-wellassa-university-students-visit-trace-expert-city',
    category: 'Visit',
    featured: false,
    publishedDate: '2026-07-31',
    publishedTime: '17:20',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE welcomed undergraduates from Uva Wellassa University for an industry visit on July 21, 2026.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-07-28%20at%205.19.01%20PM.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-24',
    title: 'Giving Back, Together: TRACE Sri Lanka and LSEG Partner for Life-Saving Impact',
    slug: 'trace-sri-lanka-and-lseg-blood-donation-campaign',
    category: 'Events',
    featured: false,
    publishedDate: '2026-07-27',
    publishedTime: '11:30',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Sri Lanka and LSEG hosted a blood donation campaign.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-07-10%20at%2011.34.18%20AM.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-25',
    title: 'Day of Discovery at TRACE Expert City for the DreamSpace Academy',
    slug: 'day-of-discovery-dreamspace-academy-trace',
    category: 'Visit',
    featured: false,
    publishedDate: '2026-07-24',
    publishedTime: '10:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Expert City hosted the DreamSpace Academy team on July 2.',
    images: ['https://tracesrilanka.lk/api/media/file/739561604_1622577483153855_4327796139551162285_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-26',
    title: 'Illuminating Tradition: Veritas Innovations Unveils First-Ever AR Poson Lantern Display',
    slug: 'veritas-innovations-first-ever-ar-poson-lantern-display',
    category: 'Technology',
    featured: false,
    publishedDate: '2026-07-23',
    publishedTime: '19:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'Veritas Innovations introduced Sri Lanka’s first AR Poson lantern display, combining Poson celebrations with interactive 3D technology.',
    images: ['https://tracesrilanka.lk/api/media/file/735415527_122131012185096382_7345193392969460843_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-27',
    title: 'ENGENESIS 2026: Bridging Engineering Talent with Industry',
    slug: 'engenesis-2026-bridging-engineering-talent-with-industry',
    category: 'Events',
    featured: false,
    publishedDate: '2026-07-21',
    publishedTime: '09:00',
    location: 'BAY 07 Space, TRACE Expert City',
    description:
      'The University of Peradeniya IMechE Student Chapter organized ENGENESIS 2026 at BAY 07 Space, TRACE City.',
    images: ['https://tracesrilanka.lk/api/media/file/1-1.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-28',
    title: 'The Sony Mega Workshop by CameraLK: A Catalyst for Photographic Excellence in Sri Lanka',
    slug: 'sony-mega-workshop-by-cameralk-trace-expert-city',
    category: 'Events',
    featured: false,
    publishedDate: '2026-07-20',
    publishedTime: '10:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Expert City hosted the Sony Mega Workshop organized by CameraLK on June 27, 2026.',
    images: ['https://tracesrilanka.lk/api/media/file/729275436_1751865415819283_2541575276580529817_n.png'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-29',
    title: 'Launching WIIN: A New Era for Wireless Intelligence and Industrial Tech at TRACE Expert City',
    slug: 'launching-wiin-wireless-intelligence-industrial-tech-trace',
    category: 'Technology',
    featured: false,
    publishedDate: '2026-07-16',
    publishedTime: '15:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      "The launch of WIIN at TRACE Expert City marks a new journey for the region's tech community.",
    images: ['https://tracesrilanka.lk/api/media/file/739782079_10164819048016880_496125771446089268_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-30',
    title: 'Inside Spot On 2026: Five Brands That Rewrote Marketing',
    slug: 'inside-spot-on-2026-five-brands-that-rewrote-marketing',
    category: 'Events',
    featured: false,
    publishedDate: '2026-07-13',
    publishedTime: '17:00',
    location: 'Bay 7, TRACE Expert City',
    description:
      'The Faculty of Brands hosted its Spot On industry forum at Bay 7, TRACE Expert City.',
    images: ['https://tracesrilanka.lk/api/media/file/733831443_122256056102138976_9014812662376652152_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-31',
    title: 'Bridging Potential and Opportunity: UKI Celebrates Tech Milestones in Batticaloa',
    slug: 'uki-celebrates-tech-milestones-in-batticaloa',
    category: 'Technology',
    featured: false,
    publishedDate: '2026-07-10',
    publishedTime: '10:30',
    location: 'Batticaloa, Sri Lanka',
    description:
      'UKI technology school celebrated Cohort 1 graduation and Cohort 2 orientation in Batticaloa on May 8, 2026.',
    images: ['https://tracesrilanka.lk/api/media/file/710518089_1296545452635782_7442817293979971693_n-1.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-32',
    title: "TRACE Angel X: Connecting Sri Lanka's Most Promising Startups with Investment Opportunities",
    slug: 'trace-angel-x-connecting-startups-with-investment',
    category: 'Innovation',
    featured: false,
    publishedDate: '2026-07-08',
    publishedTime: '11:40',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Angel X connects high-potential startups with angel investors and corporate partners.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-07-08%20at%2011.40.16.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-33',
    title: 'BREAD CENTER - The Food Tech Incubator Facility Managed by TRACE Sri Lanka',
    slug: 'bread-center-food-tech-incubator-facility-trace',
    category: 'Technology',
    featured: false,
    publishedDate: '2026-07-06',
    publishedTime: '09:30',
    location: 'Makandura, Sri Lanka',
    description:
      'The BREAD Center is a national food-tech incubator empowering agri-tech startups from research to commercialization.',
    images: ['https://tracesrilanka.lk/api/media/file/bread%20content%20img%202.webp'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-34',
    title: "TRACE Expert City and Universal College Lanka (UCL) Sign MoU to Strengthen Sri Lanka's Innovation Ecosystem",
    slug: 'trace-and-ucl-sign-mou-strengthen-innovation-ecosystem',
    category: 'News',
    featured: false,
    publishedDate: '2026-07-02',
    publishedTime: '12:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Expert City and UCL signed an MoU to advance science, technology, innovation, and entrepreneurship.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-07-02%20at%2012.01.32.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-35',
    title: 'EFASL Launches Second Cohort of Youth Leadership Program to Empower Sri Lanka’s Future Leaders',
    slug: 'efasl-launches-second-cohort-youth-leadership-program',
    category: 'Community',
    featured: false,
    publishedDate: '2026-06-25',
    publishedTime: '15:20',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'The second cohort of the EFASL Youth Leadership Program was announced at TRACE Expert City.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-06-25%20at%2015.20.45.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-36',
    title: 'SHED 10.0: Policy and Regulations for Innovation – Innovation Policy Community Meetup',
    slug: 'shed-10-policy-and-regulations-for-innovation-meetup',
    category: 'Events',
    featured: false,
    publishedDate: '2026-06-22',
    publishedTime: '17:30',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE hosted policymakers, innovators, entrepreneurs, and industry leaders to discuss policy and regulation for innovation.',
    images: ['https://tracesrilanka.lk/api/media/file/719659245_1596132712464999_6874412224328166114_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-37',
    title: 'TRACE Sri Lanka and Project Roots Sign MoU to Promote Innovation and Sustainable Development',
    slug: 'trace-and-project-roots-sign-mou',
    category: 'News',
    featured: false,
    publishedDate: '2026-06-19',
    publishedTime: '11:25',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'The partnership aims to promote innovation, technology, community engagement, and sustainable development.',
    images: ['https://tracesrilanka.lk/api/media/file/WhatsApp%20Image%202026-06-19%20at%2011.23.40.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-38',
    title: 'T2T Batch 3 Concludes with Certification Ceremony and Project Showcase',
    slug: 't2t-batch-3-concludes-certification-ceremony-showcase',
    category: 'Events',
    featured: false,
    publishedDate: '2026-06-15',
    publishedTime: '14:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Theory to Trade (T2T) Batch 3 concluded with a certification ceremony and project showcase.',
    images: ['https://tracesrilanka.lk/api/media/file/DSC01721.jpg.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-39',
    title: 'TRACE Sri Lanka Powers Startup Pitching Session at the Sri Lankan–German Business Forum 2026 Kick-Off Night',
    slug: 'trace-powers-startup-pitching-sri-lankan-german-business-forum',
    category: 'Session',
    featured: false,
    publishedDate: '2026-06-10',
    publishedTime: '18:30',
    location: 'Colombo, Sri Lanka',
    description:
      'TRACE partnered with the Sri Lankan–German Business Forum 2026 to organise a startup pitching session.',
    images: ['https://tracesrilanka.lk/api/media/file/AHK_main.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-40',
    title: 'TRACE Sri Lanka Launches Project ANGEL X to Connect Investment Ready Startups with Strategic Capital',
    slug: 'trace-launches-project-angel-x-strategic-capital',
    category: 'Events',
    featured: false,
    publishedDate: '2026-06-09',
    publishedTime: '16:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE launched ANGEL X, a private investment showcase connecting investment-ready startups with investors.',
    images: ['https://tracesrilanka.lk/api/media/file/TRACE%20ANGEL%20X%20Launch.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-41',
    title: 'TingTing - A Prixa Company Signs MoU with TRACE Sri Lanka to Drive Innovation',
    slug: 'tingting-prixa-signs-mou-with-trace-sri-lanka',
    category: 'News',
    featured: false,
    publishedDate: '2026-06-08',
    publishedTime: '11:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE supports 150+ startups and signed a partnership with TingTing.',
    images: ['https://tracesrilanka.lk/api/media/file/697409140_854415127688612_5770125918878674156_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-42',
    title: 'TRACE in the Ecosystem: Join Global Pioneers at TiECON 2026',
    slug: 'trace-in-the-ecosystem-join-global-pioneers-tiecon-2026',
    category: 'Events',
    featured: false,
    publishedDate: '2025-12-16',
    publishedTime: '09:00',
    location: 'Colombo, Sri Lanka',
    description:
      'TRACE, an ecosystem partner of TiE Colombo, invited stakeholders to TiECON 2026.',
    images: ['https://tracesrilanka.lk/api/media/file/TIE%20COLOMBO.webp'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-43',
    title: 'University of Kelaniya Signs MoU with TRACE Sri Lanka to Drive Innovation',
    slug: 'university-of-kelaniya-signs-mou-with-trace-sri-lanka',
    category: 'News',
    featured: false,
    publishedDate: '2025-11-25',
    publishedTime: '10:30',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'The University of Kelaniya and TRACE signed an MoU to foster entrepreneurship and innovation.',
    images: ['https://tracesrilanka.lk/api/media/file/UOK-Cropped.webp'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-44',
    title: 'TRACE and Uva Wellassa University Join Forces to Ignite Innovation',
    slug: 'trace-and-uva-wellassa-university-join-forces',
    category: 'News',
    featured: false,
    publishedDate: '2025-11-18',
    publishedTime: '11:00',
    location: 'Badulla & TRACE Expert City',
    description:
      'The partners signed an MoU to establish an Innovation Hub in Uva Province.',
    images: ['https://tracesrilanka.lk/api/media/file/UWU%20signing.webp'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-45',
    title: 'TRACE - Sri Lanka hosted a delegation from the University of Hamburg, Germany',
    slug: 'trace-hosted-delegation-from-university-of-hamburg',
    category: 'Delegation Visit',
    featured: false,
    publishedDate: '2025-10-06',
    publishedTime: '14:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE hosted a delegation from the University of Hamburg, Germany, at TRACE Expert City.',
    images: ['https://tracesrilanka.lk/api/media/file/ti.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-46',
    title: 'Port City Colombo Signs MOU with Trace Sri Lanka to Grow Tech Industry',
    slug: 'port-city-colombo-signs-mou-with-trace-sri-lanka',
    category: 'News',
    featured: false,
    publishedDate: '2025-09-10',
    publishedTime: '10:00',
    location: 'Colombo, Sri Lanka',
    description:
      'Port City Colombo and TRACE Sri Lanka entered a partnership to promote technology and innovation.',
    images: ['https://tracesrilanka.lk/api/media/file/1.-MoU-Signing-between-Port-City-Colombo-and-TRACE.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-47',
    title: 'TRACE Innovation Connect 2024: Engaging Sri Lanka’s Tech Diaspora for National Growth',
    slug: 'trace-innovation-connect-2024-tech-diaspora',
    category: 'Events',
    featured: false,
    publishedDate: '2025-09-10',
    publishedTime: '16:30',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'TRACE Innovation Connect 2024 brought together the Sri Lankan tech diaspora, tech leaders, entrepreneurs, foreign delegates, and diplomats.',
    images: ['https://tracesrilanka.lk/api/media/file/497447232_1246385954106345_3466920921437613882_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
  {
    _id: 'blog-48',
    title: "Spring board to 'unleashing a new era in start-up driven growth'",
    slug: 'springboard-unleashing-new-era-startup-driven-growth',
    category: 'Session',
    featured: false,
    publishedDate: '2025-09-10',
    publishedTime: '14:00',
    location: 'TRACE Expert City, Colombo 10',
    description:
      'Deputy Minister Chathuranga Abeysinghe spoke at the prelude to Disrupt Asia 2025.',
    images: ['https://tracesrilanka.lk/api/media/file/508708290_1146647357479425_6781500432549949145_n.jpg'],
    sourceUrl: 'https://tracesrilanka.lk/blog',
  },
];

const ARCHIVED_BLOG_CATEGORIES = new Map(FALLBACK_BLOGS.map(({ slug, category }) => [slug, category]));

export function formatBlogCategory({ slug, category, createdAt, updatedAt }) {
  const isLegacyCategory = LEGACY_CATEGORIES.has(category) ||
    (category === 'Technology' && LEGACY_TECHNOLOGY_VISITS.has(slug));
  // Use the corrected archive labels while preserving category choices saved in the editor.
  const wasEdited = updatedAt && updatedAt !== createdAt;
  if (isLegacyCategory && !wasEdited) {
    return ARCHIVED_BLOG_CATEGORIES.get(slug) ?? category;
  }
  return category || 'Visit';
}

