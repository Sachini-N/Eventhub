import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import '../../common/tailwind-modules.css';
import { cachedFetchJson } from '../../common/apiCache';
import { BLOG_CATEGORIES, FALLBACK_BLOGS, formatBlogCategory } from './data/blogData';
import Navbar from './components/Navbar';
import FeaturedCard from './components/FeaturedCard';
import ArticleCard from './components/ArticleCard';
import ArticleModal from './components/ArticleModal';
import SiteFooter from '../../common/SiteFooter';

const INITIAL_GRID_COUNT = 6;
const LOAD_MORE_STEP = 6;

export default function App() {
  const [blogs, setBlogs] = useState(FALLBACK_BLOGS);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_GRID_COUNT);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [linkedArticle, setLinkedArticle] = useState(() => (
    typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('article')
  ));

  const closeArticle = () => {
    setSelectedBlog(null);
    if (linkedArticle) {
      const url = new URL(window.location.href);
      url.searchParams.delete('article');
      window.history.replaceState(window.history.state, '', url);
      setLinkedArticle(null);
    }
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    cachedFetchJson('/api/blogs', { ttlMs: 30000 })
      .then((res) => {
        if (active && res?.success && Array.isArray(res.data) && res.data.length > 0) {
          setBlogs(res.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(INITIAL_GRID_COUNT);
  }, [activeCategory, searchQuery]);

  const showFeaturedBanner = activeCategory === 'All' && !searchQuery.trim();

  const featuredBlog = useMemo(() => {
    if (!showFeaturedBanner || blogs.length === 0) return null;
    return blogs.find((b) => b.featured) || blogs[0];
  }, [blogs, showFeaturedBanner]);

  const filteredBlogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return blogs.filter((blog) => {
      if (featuredBlog && (blog._id || blog.slug) === (featuredBlog._id || featuredBlog.slug)) {
        return false;
      }
      const category = formatBlogCategory(blog);
      if (activeCategory !== 'All' && category !== activeCategory) return false;
      if (query) {
        const title = (blog.title || '').toLowerCase();
        const desc = (blog.description || '').toLowerCase();
        return title.includes(query) || desc.includes(query) || category.toLowerCase().includes(query);
      }
      return true;
    });
  }, [blogs, featuredBlog, activeCategory, searchQuery]);

  const visibleBlogs = useMemo(
    () => filteredBlogs.slice(0, visibleCount),
    [filteredBlogs, visibleCount]
  );

  const hasMore = visibleCount < filteredBlogs.length;
  const openArticle = selectedBlog || (linkedArticle && (
    blogs.find((blog) => blog.slug === linkedArticle)
    ?? FALLBACK_BLOGS.find((blog) => blog.slug === linkedArticle)
  ));

  return (
    <div className="min-h-screen flex flex-col bg-trace-surface text-trace-ink">
      <Navbar />

      <main className="flex-1">
        {/* Top Page Title & Featured Card */}
        <section className="bg-gradient-to-b from-[#EFF5FC] via-[#F5F9FE] to-[#F8FAFC] pt-[var(--trace-navbar-offset)] pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0F1E36] tracking-tight">
                  Latest News
                </h1>
              </div>
              {loading && (
                <span className="text-xs font-medium text-trace-muted">
                  Syncing latest articles...
                </span>
              )}
            </div>

            {featuredBlog && (
              <FeaturedCard blog={featuredBlog} onSelect={setSelectedBlog} />
            )}
          </div>
        </section>

        {/* Category Filter Tabs + Search + Grid */}
        <section className="py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Controls Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Category Pills */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter articles by category"
              >
                {BLOG_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                        isActive
                          ? 'bg-trace-iris text-white shadow-sm'
                          : 'bg-white text-trace-copy border border-trace-line hover:border-trace-iris-soft hover:text-trace-royal'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  className="w-full pl-10 pr-9 py-2 rounded-full bg-white border border-trace-line text-xs sm:text-[13px] text-trace-copy placeholder:text-slate-400 focus:outline-none focus:border-trace-iris-hover focus:ring-2 focus:ring-trace-iris-light transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-trace-copy"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* 3-Column Articles Grid */}
            {visibleBlogs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleBlogs.map((blog) => (
                  <ArticleCard
                    key={blog._id || blog.slug || blog.title}
                    blog={blog}
                    onSelect={setSelectedBlog}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-trace-line/80 p-12 text-center space-y-3">
                <p className="text-base font-bold text-trace-ink">No matching articles found</p>
                <p className="text-xs sm:text-sm text-trace-muted">
                  Try clearing your search term or switching back to All categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-trace-iris text-white text-xs font-semibold hover:bg-trace-iris-hover transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Load More Button */}
            {hasMore && (
              <div className="pt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                  className="inline-flex items-center gap-2 bg-white hover:bg-trace-surface text-trace-copy border border-trace-line hover:border-trace-border text-xs sm:text-[13px] font-semibold px-6 py-2.5 rounded-full shadow-sm transition-all"
                >
                  <ChevronDown className="w-4 h-4 text-trace-muted" />
                  Load More Articles
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />

      <ArticleModal blog={openArticle} onClose={closeArticle} />
    </div>
  );
}

