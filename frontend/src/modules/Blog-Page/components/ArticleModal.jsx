import React, { useEffect, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin, X } from 'lucide-react';
import { DEFAULT_BLOG_FALLBACK_IMAGE, formatBlogCategory, formatBlogDate, formatBlogTime } from '../data/blogData';

export default function ArticleModal({ blog, onClose }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [blog?._id, blog?.title]);

  useEffect(() => {
    if (!blog) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [blog, onClose]);

  if (!blog) return null;

  const images = (Array.isArray(blog.images) && blog.images.length > 0
    ? blog.images
    : [DEFAULT_BLOG_FALLBACK_IMAGE]
  ).slice(0, 4);

  const safeIndex = activeImageIndex < images.length ? activeImageIndex : 0;
  const formattedDate = formatBlogDate(blog.publishedDate);
  const formattedTime = formatBlogTime(blog.publishedTime);

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={blog.title}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl border border-trace-line overflow-hidden relative max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Bar */}
        <div className="px-6 py-4 border-b border-trace-line flex items-center justify-between gap-4 bg-white sticky top-0 z-10">
          <div className="flex flex-wrap items-center gap-2">
            {blog.featured && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-trace-iris text-white">
                Featured
              </span>
            )}
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-trace-iris-tint text-trace-iris-hover border border-trace-iris-light">
              {formatBlogCategory(blog.category)}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="p-1.5 rounded-lg text-slate-400 hover:text-trace-copy hover:bg-trace-surface transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Headline & Meta */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-trace-ink leading-snug tracking-tight">
              {blog.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-[13px] text-trace-muted">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-trace-iris-hover" />
                {formattedDate}
              </span>
              {formattedTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-trace-iris-hover" />
                  {formattedTime}
                </span>
              )}
              {blog.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-trace-iris-hover" />
                  {blog.location}
                </span>
              )}
            </div>
          </div>

          {/* Photo Gallery (up to 4 photos) */}
          <div className="space-y-3">
            <div className="relative rounded-xl overflow-hidden bg-trace-surface aspect-[16/9] border border-trace-line">
              <img
                src={images[safeIndex]}
                alt={`${blog.title} - Photo ${safeIndex + 1}`}
                onError={(e) => {
                  if (e.currentTarget.src !== window.location.origin + DEFAULT_BLOG_FALLBACK_IMAGE) {
                    e.currentTarget.src = DEFAULT_BLOG_FALLBACK_IMAGE;
                  }
                }}
                className="w-full h-full object-cover object-center"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-trace-copy shadow-md flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-trace-copy shadow-md flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 right-3 bg-slate-900/75 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    {safeIndex + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {images.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative rounded-lg overflow-hidden aspect-[16/10] border-2 transition-all ${
                      idx === safeIndex
                        ? 'border-trace-iris-hover ring-2 ring-trace-iris-light'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      onError={(e) => {
                        if (e.currentTarget.src !== window.location.origin + DEFAULT_BLOG_FALLBACK_IMAGE) {
                          e.currentTarget.src = DEFAULT_BLOG_FALLBACK_IMAGE;
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Full Description */}
          <div className="space-y-3 text-sm sm:text-[15px] text-trace-copy leading-relaxed whitespace-pre-line">
            {blog.description}
          </div>
        </div>
      </div>
    </div>
  );
}

