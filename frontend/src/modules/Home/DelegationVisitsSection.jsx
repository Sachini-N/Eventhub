import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { cachedFetchJson } from '../../common/apiCache';
import { DEFAULT_BLOG_FALLBACK_IMAGE, FALLBACK_BLOGS, formatBlogDate } from '../Blog-Page/data/blogData';

const PRIME_MINISTER_VISIT = {
  label: 'Prime Minister Visit',
  title: 'Dr. Harini Amarasuriya launched NIBM NEO Ventures at TRACE Expert City.',
  href: 'https://www.nibm.ac.lk/blog/opening-ceremony-of-the-neo-ventures-hub',
  publishedDate: '2025-08-28',
  images: ['https://ceylontoday.lk/wp-content/uploads/2025/09/4-1-NIBM-696x465.jpg'],
  photoCredit: 'Ceylon Today',
  photoSource: 'https://ceylontoday.lk/2025/09/01/nibm-launches-startup-accelerator-at-trace-expert-city/',
};

const BLOG_VISITS = [
  { label: 'German Parliamentary Delegation', slug: 'trace-welcomes-german-parliamentary-delegation' },
  { label: 'Asian Development Bank Delegation', slug: 'trace-sri-lanka-showcases-innovation-ecosystem-adb-delegation' },
  { label: 'World Bank Group Visit', slug: 'trace-sri-lanka-welcomes-the-world-bank-group' },
  { label: 'C-CAMP Delegation', slug: 'c-camp-delegation-visits-trace-sri-lanka' },
];

export default function DelegationVisitsSection() {
  const [blogs, setBlogs] = useState(FALLBACK_BLOGS);

  useEffect(() => {
    let active = true;
    cachedFetchJson('/api/blogs', { ttlMs: 30000 })
      .then((result) => {
        if (active && result?.success && Array.isArray(result.data) && result.data.length > 0) {
          setBlogs(result.data);
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const visits = [PRIME_MINISTER_VISIT, ...BLOG_VISITS.flatMap(({ label, slug }) => {
    const article = blogs.find((blog) => blog.slug === slug)
      ?? FALLBACK_BLOGS.find((blog) => blog.slug === slug);
    return article ? [{ ...article, label, href: `/blog?article=${encodeURIComponent(slug)}` }] : [];
  })];

  return (
    <section className="home-delegation-visits" aria-labelledby="delegation-visits-title">
      <div className="wrap">
        <div className="head">
          <h2 id="delegation-visits-title">Delegation Visits at TRACE Expert City</h2>
        </div>

        <div className="home-photo-grid">
          {visits.map(({ label, title, images, publishedDate, href, photoCredit, photoSource }) => (
            <article className="home-photo-card delegation-visit-card" key={label}>
              <img
                src={images?.[0] || DEFAULT_BLOG_FALLBACK_IMAGE}
                alt=""
                width="1672"
                height="941"
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  const image = event.currentTarget;
                  if (image.getAttribute('src') !== DEFAULT_BLOG_FALLBACK_IMAGE) image.src = DEFAULT_BLOG_FALLBACK_IMAGE;
                }}
              />
              <div className="home-photo-card-body">
                <div>
                  {publishedDate && <time dateTime={publishedDate}>{formatBlogDate(publishedDate)}</time>}
                  <h3>{label}</h3>
                  <p>{title}</p>
                  {photoSource && <a className="visit-photo-credit" href={photoSource}>Event photo by {photoCredit}</a>}
                </div>
                <a className="btn p" href={href} aria-label={`Read about the ${label}`}>
                  Read Article <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
